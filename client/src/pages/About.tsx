import { CheckIcon } from "@/assets/svg/ServiceIcons";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Accurate Management System, a leading management system consultant in Saudi Arabia with 12+ years of experience."
        keywords={["about Accurate", "management system consultant", "Saudi Arabia", "business solutions", "IT consulting", "company history"]}
        ogType="website"
      />
      <main>
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-center mb-8">Your Trusted Management System Consultant in Saudi Arabia</h1>
              <p className="text-lg mb-6">
                Welcome to Accurate Management System, a leading management system consultant in Saudi Arabia. Since our inception, we have been dedicated to helping businesses unlock their true potential through tailored software solutions.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
                <p className="mb-4">
                  At Accurate Management System, our mission is to empower businesses by providing them with the tools they need to grow, adapt, and succeed. We specialize in offering customized management solutions that are designed to streamline business processes and maximize productivity.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-secondary">Our Vision</h2>
                <p className="mb-4">
                  Our vision is to be the leading management system partner for businesses across Saudi Arabia. We believe in creating software solutions that not only simplify day-to-day operations but also foster innovation and growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">Management System Consulting</h3>
                <p>
                  Our experienced consultants work with you to assess your business needs, recommend the right solutions, and guide you through the entire implementation process.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">System Customization</h3>
                <p>
                  We provide full customization services, ensuring that our systems fit seamlessly into your existing processes and help optimize workflow.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">Training & Support</h3>
                <p>
                  We offer comprehensive training sessions to get your team comfortable with our systems and provide ongoing support to help you troubleshoot any issues that arise.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Commitment</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-start">
                <div className="mr-4 bg-green-100 p-3 rounded-full">
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Client-Centric</h3>
                  <p>
                    At Accurate Management System, our clients come first. We take the time to understand your business needs and offer solutions that truly add value.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="mr-4 bg-green-100 p-3 rounded-full">
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Industry Expertise</h3>
                  <p>
                    With years of experience and numerous successful management system implementations, we bring unparalleled expertise and industry knowledge to every project.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="mr-4 bg-green-100 p-3 rounded-full">
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Quality & Reliability</h3>
                  <p>
                    We pride ourselves on delivering high-quality, reliable software solutions that meet the needs of modern businesses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50 text-center">
          <div className="container mx-auto px-4">
            <p className="text-xl font-medium max-w-3xl mx-auto">
              We are a team of passionate people whose goal is to improve everyone's life. Our services are designed for small to medium size companies.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

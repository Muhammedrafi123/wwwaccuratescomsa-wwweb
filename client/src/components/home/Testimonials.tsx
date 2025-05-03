import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Clients Say About Our Odoo Services</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            Hear from businesses who have transformed their operations with our Odoo ERP solutions.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-neutral-800 mb-6 text-lg">
              "We are extremely satisfied with the after-sales support provided by Accurate Management System. After transitioning from another service provider, we have experienced a significant improvement in the quality of support and service. We are now collaborating with Accurate on our new projects and are impressed with the professionalism and efficiency. We highly recommend Accurate Management System to other companies seeking reliable and innovative solutions."
            </p>
            <div className="flex flex-col">
              <p className="font-semibold text-lg">Ahmed Shkoukani</p>
              <p className="text-neutral-600">Group Finance Director, Tanajib Group, Saudi Arabia</p>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-primary font-medium">
                Trusted by leading businesses across Saudi Arabia for Odoo ERP excellence
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

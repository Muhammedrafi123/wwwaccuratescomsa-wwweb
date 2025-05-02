import { Star } from "lucide-react";

interface TestimonialProps {
  quote: string;
  name: string;
  title: string;
}

const testimonials: TestimonialProps[] = [
  {
    quote: "Accurates transformed our operations with their Odoo implementation. Their team's expertise and support made the transition seamless. Our efficiency has improved dramatically.",
    name: "Abdullah Al-Otaibi",
    title: "Operations Manager, Manufacturing Company"
  },
  {
    quote: "The ZATCA e-invoicing solution from Accurates saved us countless hours of compliance work. Their system integrated perfectly with our existing setup and their support team is always available.",
    name: "Fatima Al-Harbi",
    title: "Finance Director, Retail Chain"
  }
];

function Testimonial({ quote, name, title }: TestimonialProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8">
      <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
        ))}
      </div>
      <p className="text-neutral-800 mb-6">"{quote}"</p>
      <div className="flex items-center">
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-neutral-600">{title}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            Hear from businesses who have transformed their operations with our ERP solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Testimonial
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              title={testimonial.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

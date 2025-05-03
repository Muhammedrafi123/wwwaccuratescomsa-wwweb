import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialData {
  quote: string;
  name: string;
  title: string;
}

const testimonialData: TestimonialData[] = [
  {
    quote: "We are extremely satisfied with the after-sales support provided by Accurate Management System. After transitioning from another service provider, we have experienced a significant improvement in the quality of support and service. We are now collaborating with Accurate on our new projects and are impressed with the professionalism and efficiency. We highly recommend Accurate Management System to other companies seeking reliable and innovative solutions.",
    name: "Ahmed Shkoukani",
    title: "Group Finance Director, Tanajib Group, Saudi Arabia"
  },
  {
    quote: "Accurate Management System has greatly improved our business operations with its ERP solution. It helps manage all aspects of company operations across multiple companies efficiently. Their expertise in multi-company management has streamlined our processes and improved decision-making. The team is professional, supportive, and always available when needed. We are happy with their service and would recommend Accurate to businesses looking for reliable ERP system.",
    name: "Sirajudheen Thambi",
    title: "General Manager, Industrial Technology Co. Ltd, Saudi Arabia"
  },
  {
    quote: "I was very pleased with the work and efforts provided. They really have the ground level of understanding of the systems I was working with. I will definitely hire them again.",
    name: "Daniel Santiago",
    title: "Owner, Finally Good IT, USA"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === 0 ? testimonialData.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === testimonialData.length - 1 ? 0 : prev + 1));
  };
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [activeIndex]);
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Clients Say About Our Odoo Services</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            Hear from businesses who have transformed their operations with our Odoo ERP solutions.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10 min-h-[280px] md:min-h-[320px]">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            
            <div className="animate-fadeIn">
              <p className="text-neutral-800 mb-6 text-lg">
                "{testimonialData[activeIndex].quote}"
              </p>
              <div className="flex flex-col">
                <p className="font-semibold text-lg">{testimonialData[activeIndex].name}</p>
                <p className="text-neutral-600">{testimonialData[activeIndex].title}</p>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
              <p className="text-primary font-medium hidden md:block">
                Trusted by leading businesses across Saudi Arabia for Odoo ERP excellence
              </p>
              <div className="flex gap-2 mx-auto md:mx-0">
                {testimonialData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === activeIndex ? "bg-primary" : "bg-gray-300"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-between mt-4">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={handlePrev}
              disabled={isAnimating}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={handleNext}
              disabled={isAnimating}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

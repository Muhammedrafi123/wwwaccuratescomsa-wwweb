import {
  PartnerIcon,
  BusinessFocusIcon,
  ExperienceIcon,
  CustomerSatisfactionIcon,
  CustomersIcon
} from "@/assets/svg/ServiceIcons";

const reasons = [
  {
    icon: PartnerIcon,
    title: "Official Odoo Partner",
    description: "We are an official Odoo partner, ensuring top-quality service and expertise."
  },
  {
    icon: BusinessFocusIcon,
    title: "Core Business Focus",
    description: "Odoo is our core business focus; we do not engage in any side businesses."
  },
  {
    icon: ExperienceIcon,
    title: "10+ Years Experience",
    description: "Our team boasts over 10 years of experience in Odoo implementation and support."
  },
  {
    icon: CustomerSatisfactionIcon,
    title: "Customer Satisfaction",
    description: "Customer satisfaction and exceptional customer service are our top priorities."
  },
  {
    icon: CustomersIcon,
    title: "100+ Customers",
    description: "Active since 2017 with over 100 customers in the Kingdom."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Accurates?</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            We are committed to providing exceptional ERP solutions and services that transform businesses.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-start mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <reason.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                  <p className="text-neutral-800">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

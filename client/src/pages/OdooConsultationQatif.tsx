import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Ship,
  Factory,
  PackageSearch,
  Phone,
  Bot,
  FileSearch,
  UserCheck,
  UserCog,
  Warehouse
} from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import { useLanguage } from "@/contexts/LanguageContext";
import Breadcrumbs from "@/components/shared/Breadcrumbs";

export default function OdooConsultationQatif() {
  const { language } = useLanguage();
  
  const consultationServices = [
    {
      id: 1,
      title: "Marine & Fishing Industry Solutions",
      description: "Specialized Odoo implementations for Qatif's fishing industry and marine businesses including fleet management and supply chain optimization.",
      icon: <Ship className="h-6 w-6 text-primary" />,
      features: [
        "Fishing fleet management",
        "Seafood processing and tracking",
        "Marine supply chain optimization"
      ]
    },
    {
      id: 2,
      title: "Manufacturing & Industry Solutions",
      description: "Comprehensive ERP solutions for Qatif's manufacturing sector, with special focus on food processing and local industrial operations.",
      icon: <Factory className="h-6 w-6 text-primary" />,
      features: [
        "Production planning and scheduling",
        "Quality control management",
        "Equipment maintenance tracking"
      ]
    },
    {
      id: 3,
      title: "Wholesale & Distribution",
      description: "Tailored Odoo solutions for Qatif's active distribution businesses and commercial operations.",
      icon: <Warehouse className="h-6 w-6 text-primary" />,
      features: [
        "Inventory and warehouse management",
        "Distribution route optimization",
        "Wholesale pricing and contracts"
      ]
    },
    {
      id: 4,
      title: "Business Process Analysis",
      description: "Expert assessment of your Qatif business operations to identify bottlenecks and improvement opportunities with Odoo ERP.",
      icon: <FileSearch className="h-6 w-6 text-primary" />,
      features: [
        "Comprehensive workflow analysis",
        "Identification of operational inefficiencies",
        "Process optimization recommendations"
      ]
    },
    {
      id: 5,
      title: "Retail Management Systems",
      description: "Specialized Odoo POS and inventory solutions for Qatif's retail businesses and markets.",
      icon: <PackageSearch className="h-6 w-6 text-primary" />,
      features: [
        "Point of Sale customization",
        "Inventory and warehouse optimization",
        "Customer loyalty program integration"
      ]
    },
    {
      id: 6,
      title: "Financial & Accounting Integration",
      description: "Expert guidance on implementing Odoo Finance for Qatif businesses with focus on local regulations and practices.",
      icon: <CircleDollarSign className="h-6 w-6 text-primary" />,
      features: [
        "Saudi accounting standards compliance",
        "Banking integration configurations",
        "Financial reporting automation"
      ]
    }
  ];

  const consultationProcess = [
    {
      id: 1,
      title: "Initial Needs Assessment",
      description: "We begin by understanding your Qatif business operations, challenges, and goals through detailed discussions and evaluations.",
      icon: <ClipboardList className="h-8 w-8 text-primary" />
    },
    {
      id: 2,
      title: "Solution Mapping",
      description: "Our consultants map your requirements to Odoo's capabilities, identifying the optimal modules and configurations for your Qatif business.",
      icon: <PackageSearch className="h-8 w-8 text-primary" />
    },
    {
      id: 3,
      title: "Roadmap Development",
      description: "We create a detailed implementation plan with timelines, milestones, and resource requirements specific to your business needs.",
      icon: <Bot className="h-8 w-8 text-primary" />
    },
    {
      id: 4,
      title: "ROI Analysis",
      description: "Our team provides a comprehensive analysis of expected returns and benefits from your Odoo implementation in Qatif.",
      icon: <CircleDollarSign className="h-8 w-8 text-primary" />
    },
    {
      id: 5,
      title: "Team Assessment",
      description: "We evaluate your team's readiness and training needs to ensure a smooth transition to the Odoo system.",
      icon: <UserCheck className="h-8 w-8 text-primary" />
    },
    {
      id: 6,
      title: "Implementation Partner Selection",
      description: "If needed, we help you select the right implementation partner from our network of certified professionals serving Qatif.",
      icon: <UserCog className="h-8 w-8 text-primary" />
    }
  ];

  const nearbyLocations = [
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Al Khobar", href: "/locations/odoo-khobar" },
    { name: "Dhahran", href: "/odoo-consultation-in-dhahran" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Al Ahsa", href: "/odoo-consultation-in-al-ahsa" }
  ];
  
  const faqs = [
    {
      question: "What is Odoo Consultation and why do I need it for my business in Qatif?",
      answer: "Odoo Consultation is a professional service that helps businesses identify the best ways to implement Odoo ERP to meet their specific needs. For Qatif businesses, it's essential as it ensures you get a tailored solution that addresses your unique operational challenges, optimizes your workflows, and maximizes your return on investment in Odoo. Our consultants understand the specific business environment in Qatif, including the fishing industry, manufacturing, and distribution sectors that are prevalent in the area."
    },
    {
      question: "How long does the Odoo consultation process take for a business in Qatif?",
      answer: "The consultation duration varies depending on your business size and complexity. For most small to medium businesses in Qatif, the initial consultation typically takes 1-2 weeks. Larger enterprises may require 3-4 weeks for a comprehensive assessment. Our goal is to be thorough while respecting your time constraints, and we understand the specific pace and business cycles in the Qatif area."
    },
    {
      question: "Do you provide Arabic-speaking consultants for Odoo projects in Qatif?",
      answer: "Yes, we have a team of bilingual consultants fluent in both Arabic and English. This ensures clear communication throughout the consultation process and helps us better understand the unique business terminology and practices in Qatif. Our local expertise combined with bilingual capabilities makes our consultation services particularly effective for businesses in the region."
    },
    {
      question: "How much does Odoo consultation cost for Qatif businesses?",
      answer: "Our consultation fees are structured based on the scope and complexity of your business needs. For small businesses in Qatif, we offer streamlined consultation packages starting from SAR 5,000. For medium to large enterprises with more complex requirements, we provide customized quotes after an initial discovery meeting. We're committed to delivering value that exceeds the investment in our consultation services."
    },
    {
      question: "What makes your Odoo consultation services unique for Qatif businesses?",
      answer: "Our consultation services for Qatif businesses stand out due to our deep understanding of the local business ecosystem, particularly the fishing industry, manufacturing, and distribution sectors. We have consultants who are familiar with Qatif's economic dynamics and can provide insights that are directly relevant to your business environment. Additionally, we offer bilingual consultations and have experience with the specific regulatory requirements affecting businesses in the region."
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Consultation in Qatif | Expert Odoo ERP Consultants"
        description="Professional Odoo consultation services in Qatif. Our expert consultants analyze your business needs and provide tailored Odoo ERP solutions for fishing industry, manufacturing, and distribution businesses in the Qatif region."
        keywords={[
          "Odoo Consultation Qatif",
          "ERP Consultants Qatif",
          "Odoo Fishing Industry Solutions",
          "Manufacturing ERP Qatif",
          "Distribution Management Systems",
          "Business Consultation Qatif",
          "Odoo Implementation Eastern Province",
          "Qatif Digital Transformation"
        ]}
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Breadcrumb Navigation */}
        <div className="bg-gray-50 py-4">
          <div className="container mx-auto">
            <Breadcrumbs 
              items={[
                { 
                  name: <TranslatedText en="Services" ar="الخدمات" />, 
                  href: "/services" 
                },
                { 
                  name: <TranslatedText en="Odoo Consultation" ar="استشارات أودو" />, 
                  href: "/services/odoo-consultation" 
                },
                { 
                  name: <TranslatedText en="Qatif" ar="القطيف" />, 
                  href: "/odoo-consultation-in-qatif" 
                }
              ]} 
            />
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black mb-6">
                <TranslatedText
                  en="Odoo Consultation Services in Qatif"
                  ar="خدمات استشارات أودو في القطيف"
                />
              </h1>
              <p className="text-lg md:text-xl mb-8 leading-relaxed">
                <TranslatedText
                  en="Expert Odoo ERP consultation tailored for Qatif's fishing industry, manufacturing businesses, and distribution sector. Our certified consultants help optimize your operations with Odoo's powerful business management solutions."
                  ar="استشارات متخصصة في نظام أودو لإدارة موارد المؤسسات مصممة خصيصًا لصناعة صيد الأسماك، والشركات الصناعية، وقطاع التوزيع في القطيف. يساعد مستشارونا المعتمدون في تحسين عملياتك باستخدام حلول أودو القوية لإدارة الأعمال."
                />
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                <Button asChild size="lg" className="text-base">
                  <Link href="/contact">
                    <TranslatedText
                      en="Schedule a Consultation"
                      ar="جدولة استشارة"
                    />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white bg-opacity-20 text-white border-white text-base">
                  <Link href="/services/odoo-implementation">
                    <TranslatedText
                      en="Our Implementation Process"
                      ar="عملية التنفيذ لدينا"
                    />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 text-sm font-medium px-4 py-1">
                <TranslatedText
                  en="SPECIALIZED FOR QATIF"
                  ar="متخصص للقطيف"
                />
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                <TranslatedText
                  en="Our Consultation Services"
                  ar="خدمات الاستشارات لدينا"
                />
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                <TranslatedText
                  en="Comprehensive Odoo consultation services designed specifically for businesses operating in Qatif and the surrounding region."
                  ar="خدمات استشارات أودو الشاملة المصممة خصيصًا للشركات العاملة في القطيف والمنطقة المحيطة بها."
                />
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {consultationServices.map((service) => (
                <Card key={service.id} className="border border-gray-200 hover:border-primary hover:shadow-md transition-all overflow-hidden">
                  <CardContent className="p-6">
                    <div className="p-2 bg-primary bg-opacity-10 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-black mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mr-2" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Process Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 text-sm font-medium px-4 py-1">
                <TranslatedText
                  en="OUR APPROACH"
                  ar="نهجنا"
                />
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                <TranslatedText
                  en="The Consultation Process"
                  ar="عملية الاستشارة"
                />
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                <TranslatedText
                  en="Our structured methodology ensures we deliver comprehensive, actionable insights for your Qatif business."
                  ar="تضمن منهجيتنا المنظمة تقديم رؤى شاملة وقابلة للتنفيذ لعملك في القطيف."
                />
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {consultationProcess.map((step) => (
                <div key={step.id} className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col h-full">
                  <div className="mb-4 flex items-center">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mr-4">
                      {step.icon}
                    </div>
                    <span className="text-primary font-bold text-lg">Step {step.id}</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Services Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 text-sm font-medium px-4 py-1">
                <TranslatedText
                  en="REGIONAL COVERAGE"
                  ar="التغطية الإقليمية"
                />
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                <TranslatedText
                  en="Serving Qatif and Beyond"
                  ar="خدمة القطيف وما بعدها"
                />
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                <TranslatedText
                  en="Our consultation services extend throughout Qatif and neighboring areas in the Eastern Province."
                  ar="تمتد خدمات الاستشارات لدينا في جميع أنحاء القطيف والمناطق المجاورة في المنطقة الشرقية."
                />
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Tabs defaultValue="main" className="w-full">
                <TabsList className="grid grid-cols-2 w-full mb-8">
                  <TabsTrigger value="main">
                    <TranslatedText
                      en="Qatif Focus Areas"
                      ar="مناطق التركيز في القطيف"
                    />
                  </TabsTrigger>
                  <TabsTrigger value="nearby">
                    <TranslatedText
                      en="Nearby Locations"
                      ar="المواقع القريبة"
                    />
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="main" className="border rounded-lg p-6">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Qatif City</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Tarout Island</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Safwa</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Saihat</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Awamiyah</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Rabiah</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Umm Al Hamam</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Qatif Industrial Area</span>
                    </li>
                  </ul>
                </TabsContent>
                <TabsContent value="nearby" className="border rounded-lg p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {nearbyLocations.map((location, index) => (
                      <Button key={index} variant="outline" asChild className="justify-start">
                        <Link href={location.href}>
                          {location.name}
                        </Link>
                      </Button>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4">
                <TranslatedText
                  en="FREQUENTLY ASKED QUESTIONS"
                  ar="الأسئلة المتكررة"
                />
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                <TranslatedText
                  en="Common Questions About Odoo Consultation in Qatif"
                  ar="أسئلة شائعة حول استشارات أودو في القطيف"
                />
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-semibold text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                <TranslatedText
                  en="Ready to Transform Your Qatif Business with Odoo?"
                  ar="هل أنت مستعد لتحويل عملك في القطيف مع أودو؟"
                />
              </h2>
              <p className="text-xl text-white mb-8 opacity-90">
                <TranslatedText
                  en="Contact our experts today for a personalized consultation tailored to your business needs."
                  ar="تواصل مع خبرائنا اليوم للحصول على استشارة مخصصة تناسب احتياجات عملك."
                />
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 text-base">
                  <Link href="/contact">
                    <TranslatedText
                      en="Schedule a Consultation"
                      ar="جدولة استشارة"
                    />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-base">
                  <Link href="/contact">
                    <Phone className="mr-2 h-5 w-5" />
                    <TranslatedText
                      en="Contact Us"
                      ar="اتصل بنا"
                    />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
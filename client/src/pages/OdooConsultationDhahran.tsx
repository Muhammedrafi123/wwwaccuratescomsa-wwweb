import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart,
  Briefcase,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Database,
  Building,
  Droplets,
  GraduationCap,
  Phone,
  Bot,
  FileSearch,
  UserCheck,
  UserCog
} from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import { useLanguage } from "@/contexts/LanguageContext";
import Breadcrumbs from "@/components/shared/Breadcrumbs";

export default function OdooConsultationDhahran() {
  const { language } = useLanguage();
  
  const consultationServices = [
    {
      id: 1,
      title: "Oil & Gas Industry Solutions",
      description: "Specialized Odoo implementations for Dhahran's oil and gas companies, including upstream and downstream operations.",
      icon: <Droplets className="h-6 w-6 text-primary" />,
      features: [
        "Supply chain optimization for oil & gas",
        "Equipment maintenance scheduling",
        "Compliance and safety management"
      ]
    },
    {
      id: 2,
      title: "Corporate & Enterprise ERP",
      description: "Comprehensive ERP solutions for large corporate entities and multinational companies headquartered in Dhahran.",
      icon: <Building className="h-6 w-6 text-primary" />,
      features: [
        "Multi-entity management",
        "Intercompany operations",
        "International accounting compliance"
      ]
    },
    {
      id: 3,
      title: "Research & Development Management",
      description: "Tailored Odoo solutions for R&D operations, supporting Dhahran's position as a research and innovation hub.",
      icon: <GraduationCap className="h-6 w-6 text-primary" />,
      features: [
        "Project management for R&D teams",
        "Intellectual property tracking",
        "Research funding allocation"
      ]
    },
    {
      id: 4,
      title: "Data Integration & Business Intelligence",
      description: "Advanced analytics and data integration services for Dhahran businesses seeking data-driven decision making.",
      icon: <BarChart className="h-6 w-6 text-primary" />,
      features: [
        "Custom reporting dashboards",
        "Data warehouse integration",
        "Predictive analytics implementation"
      ]
    },
    {
      id: 5,
      title: "Financial Management Systems",
      description: "Expert guidance on implementing Odoo Finance for Dhahran businesses with complex financial operations.",
      icon: <CircleDollarSign className="h-6 w-6 text-primary" />,
      features: [
        "Budget management and forecasting",
        "Investment portfolio tracking",
        "Multi-currency operations"
      ]
    },
    {
      id: 6,
      title: "Enterprise Database Solutions",
      description: "Secure and scalable database implementations for Dhahran enterprises with large-scale data requirements.",
      icon: <Database className="h-6 w-6 text-primary" />,
      features: [
        "Database architecture optimization",
        "Data security implementation",
        "Performance tuning for large datasets"
      ]
    }
  ];

  const consultationProcess = [
    {
      id: 1,
      title: "Discovery and Analysis",
      description: "We begin by thoroughly understanding your Dhahran business operations, challenges, and strategic objectives.",
      icon: <ClipboardList className="h-8 w-8 text-primary" />
    },
    {
      id: 2,
      title: "Gap Assessment",
      description: "Our consultants identify gaps between your current systems and the optimal Odoo configuration for your needs.",
      icon: <FileSearch className="h-8 w-8 text-primary" />
    },
    {
      id: 3,
      title: "Solution Design",
      description: "We create a tailored Odoo solution design that addresses your specific business requirements in Dhahran.",
      icon: <Bot className="h-8 w-8 text-primary" />
    },
    {
      id: 4,
      title: "Investment Analysis",
      description: "Our team provides detailed cost-benefit analysis and ROI projections for your Odoo implementation.",
      icon: <CircleDollarSign className="h-8 w-8 text-primary" />
    },
    {
      id: 5,
      title: "Organizational Readiness",
      description: "We assess your team's preparation for the new system and develop a change management strategy.",
      icon: <UserCheck className="h-8 w-8 text-primary" />
    },
    {
      id: 6,
      title: "Implementation Planning",
      description: "We develop a comprehensive roadmap for implementing Odoo in your Dhahran organization with clear milestones.",
      icon: <UserCog className="h-8 w-8 text-primary" />
    }
  ];

  const nearbyLocations = [
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Al Khobar", href: "/locations/odoo-khobar" },
    { name: "Al Ahsa", href: "/odoo-consultation-in-al-ahsa" },
    { name: "Qatif", href: "/odoo-consultation-in-qatif" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" }
  ];
  
  const faqs = [
    {
      question: "How does your Odoo consultation approach cater specifically to Dhahran businesses?",
      answer: "Our consultation approach for Dhahran businesses is tailored to the unique ecosystem dominated by oil & gas companies, research institutions, and corporate headquarters. We understand the specific compliance requirements, security concerns, and operational complexities faced by organizations in this strategic hub. Our consultants have extensive experience working with major corporations in Dhahran and bring industry-specific insights that ensure your Odoo implementation addresses the unique challenges and opportunities in this business environment."
    },
    {
      question: "What makes your Odoo consultation services suitable for corporate entities in Dhahran?",
      answer: "Our consultation services are specifically designed for the complex needs of corporate entities in Dhahran. We excel in handling multi-entity operations, intercompany transactions, and enterprise-scale implementations. Our team has experience working with multinational corporations headquartered in Dhahran, and we understand the governance, compliance, and reporting requirements unique to large enterprises in the region. Additionally, our consultants are familiar with the integrations needed for corporate systems commonly used in Dhahran's business environment."
    },
    {
      question: "Do you have experience with Odoo implementations for research institutions in Dhahran?",
      answer: "Yes, we have extensive experience implementing Odoo solutions for research institutions and R&D departments in Dhahran, particularly those connected to the energy sector. Our consultants understand the unique requirements of managing research projects, tracking intellectual property, allocating grants and funding, and coordinating with international research partners. We've successfully implemented Odoo systems that support the innovation ecosystem in Dhahran while maintaining the data security and integrity essential for research operations."
    },
    {
      question: "How long does the Odoo consultation process typically take for a business in Dhahran?",
      answer: "The consultation timeline varies based on the size and complexity of your organization. For small to medium businesses in Dhahran, the initial consultation typically spans 2-3 weeks. For larger corporate entities or organizations with complex operations, the comprehensive consultation process may take 4-6 weeks. We focus on being thorough while maintaining efficiency, and we can adjust our timeline to accommodate urgent business needs while ensuring all critical aspects are addressed."
    },
    {
      question: "What security considerations do you address during Odoo consultations for Dhahran businesses?",
      answer: "Security is a paramount concern for Dhahran businesses, especially those in the energy sector or handling sensitive corporate data. Our consultation process includes a comprehensive security assessment covering data protection, access controls, authentication protocols, and compliance with both international standards and local Saudi regulations. We address industry-specific security requirements, particularly for oil & gas operations, and ensure your Odoo implementation incorporates appropriate security measures for sensitive operational and financial data."
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Consultation in Dhahran | Expert ERP Consultants"
        description="Professional Odoo consultation services in Dhahran. Our expert consultants analyze your business needs and provide tailored Odoo ERP solutions for oil & gas companies, corporate entities, and research institutions in the Dhahran region."
        keywords={[
          "Odoo Consultation Dhahran",
          "ERP Consultants Dhahran",
          "Oil Gas ERP Solutions",
          "Corporate ERP Dhahran",
          "Research Institution ERP",
          "Business Intelligence Dhahran",
          "Odoo Implementation Eastern Province",
          "Dhahran Digital Transformation"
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
                  name: <TranslatedText en="Dhahran" ar="الظهران" />, 
                  href: "/odoo-consultation-in-dhahran" 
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
                  en="Odoo Consultation Services in Dhahran"
                  ar="خدمات استشارات أودو في الظهران"
                />
              </h1>
              <p className="text-lg md:text-xl mb-8 leading-relaxed">
                <TranslatedText
                  en="Expert Odoo ERP consultation customized for Dhahran's oil & gas companies, corporate entities, and research institutions. Our certified consultants deliver strategic ERP solutions that enhance operational efficiency and drive business growth."
                  ar="استشارات متخصصة في نظام أودو لإدارة موارد المؤسسات مصممة خصيصًا لشركات النفط والغاز والكيانات المؤسسية ومؤسسات البحث في الظهران. يقدم مستشارونا المعتمدون حلول تخطيط موارد المؤسسات الاستراتيجية التي تعزز الكفاءة التشغيلية وتدفع نمو الأعمال."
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
                  en="SPECIALIZED FOR DHAHRAN"
                  ar="متخصص للظهران"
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
                  en="Comprehensive Odoo consultation services designed specifically for the strategic business hub of Dhahran."
                  ar="خدمات استشارات أودو الشاملة المصممة خصيصًا لمركز الأعمال الاستراتيجي في الظهران."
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
                  en="Our structured methodology ensures we deliver strategic, actionable insights for your Dhahran enterprise."
                  ar="تضمن منهجيتنا المنظمة تقديم رؤى استراتيجية وقابلة للتنفيذ لمؤسستك في الظهران."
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
                  en="Serving Dhahran and Surrounding Areas"
                  ar="خدمة الظهران والمناطق المحيطة"
                />
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                <TranslatedText
                  en="Our consultation services extend throughout Dhahran and neighboring areas in the Eastern Province."
                  ar="تمتد خدمات الاستشارات لدينا في جميع أنحاء الظهران والمناطق المجاورة في المنطقة الشرقية."
                />
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Tabs defaultValue="main" className="w-full">
                <TabsList className="grid grid-cols-2 w-full mb-8">
                  <TabsTrigger value="main">
                    <TranslatedText
                      en="Dhahran Focus Areas"
                      ar="مناطق التركيز في الظهران"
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
                      <span>Dhahran Techno Valley</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>King Fahd University Area</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Aramco Compound</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Dhahran Mall Area</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al Doha District</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al Qusur District</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Dana District</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Dhahran Airport</span>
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
                  en="Common Questions About Odoo Consultation in Dhahran"
                  ar="أسئلة شائعة حول استشارات أودو في الظهران"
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
                  en="Ready to Transform Your Dhahran Organization with Odoo?"
                  ar="هل أنت مستعد لتحويل مؤسستك في الظهران مع أودو؟"
                />
              </h2>
              <p className="text-xl text-white mb-8 opacity-90">
                <TranslatedText
                  en="Contact our experts today for a strategic consultation tailored to your enterprise needs."
                  ar="تواصل مع خبرائنا اليوم للحصول على استشارة استراتيجية مخصصة لاحتياجات مؤسستك."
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
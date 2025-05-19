import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Tractor,
  Store,
  Leaf,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Trees,
  ChevronDown,
  Landmark,
  History,
  Globe,
  LucideIcon,
  Mountain
} from "lucide-react";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooImplementationAlAhsa() {
  const { language } = useLanguage();
  const implementationPhases = [
    {
      title: "Heritage-Conscious Assessment",
      description: "Our specialists develop a comprehensive understanding of your business within Al Ahsa's unique cultural and economic context.",
      steps: [
        "Cultural compatibility assessment for technology integration",
        "Process mapping incorporating traditional business practices",
        "Preservation strategy for cultural knowledge and heritage elements"
      ]
    },
    {
      title: "Balanced Digital Solution",
      description: "We design an Odoo solution that respects traditional business values while bringing modern efficiency.",
      steps: [
        "Heritage-sensitive workflow design that preserves cultural business practices",
        "Bilingual system configuration optimized for Arabic-first operations",
        "Integration planning with local agricultural and tourism systems"
      ]
    },
    {
      title: "Culturally-Attuned Implementation",
      description: "Our expert team implements Odoo with careful consideration for Al Ahsa's business traditions.",
      steps: [
        "Phased rollout respecting seasonal agricultural cycles",
        "Traditional craft production management configuration",
        "Cultural heritage documentation and preservation features"
      ]
    },
    {
      title: "Community-Integrated Training",
      description: "We provide comprehensive training that respects local learning styles and business protocols.",
      steps: [
        "Arabic-first training materials tailored to local business vocabulary",
        "Multi-generational training approach bridging traditional and modern perspectives",
        "Community knowledge-sharing sessions for broader adoption"
      ]
    }
  ];

  const benefitsData = [
    {
      title: "Agricultural Excellence",
      description: "Specialized configurations for date palm farms, oasis agriculture, and agricultural processing businesses.",
      icon: Trees
    },
    {
      title: "Cultural Heritage Integration",
      description: "Solutions that preserve and enhance traditional craft production while improving business efficiency.",
      icon: History
    },
    {
      title: "Tourism Experience Management",
      description: "Optimized systems for businesses serving visitors to Al Ahsa's UNESCO World Heritage sites.",
      icon: Mountain
    },
    {
      title: "Traditional Commerce Support",
      description: "Modern digital solutions respectful of Al Ahsa's established business traditions and markets.",
      icon: Landmark
    }
  ];

  const implementationProcessSteps = [
    {
      number: "01",
      title: "Heritage Consultation",
      description: "We meet with business owners and community elders to understand traditional business practices in Al Ahsa."
    },
    {
      number: "02",
      title: "Dual-Perspective Analysis",
      description: "Our team examines your business from both traditional and modern operational perspectives."
    },
    {
      number: "03",
      title: "Balanced Digital Design",
      description: "We create an implementation plan that preserves cultural values while enhancing operational efficiency."
    },
    {
      number: "04",
      title: "Culturally-Attuned Configuration",
      description: "Our specialists configure Odoo to respect traditional business practices unique to Al Ahsa."
    },
    {
      number: "05",
      title: "Knowledge Preservation",
      description: "We implement systems to document and preserve traditional business knowledge within the digital platform."
    },
    {
      number: "06",
      title: "Community-Integrated Learning",
      description: "Your team receives training that respects local learning traditions and builds internal expertise."
    },
    {
      number: "07",
      title: "Seasonal Transition Support",
      description: "We provide implementation support aligned with agricultural seasons and traditional business cycles."
    },
    {
      number: "08",
      title: "Cultural Heritage Celebration",
      description: "We help document the successful integration of traditional practices with modern digital efficiency."
    }
  ];

  const caseStudies = [
    {
      company: "Al Ahsa Heritage Crafts Association",
      industry: "Traditional Crafts",
      challenge: "Preserving traditional craft techniques while improving market access and business sustainability",
      solution: "Implemented Odoo with specialized craft production modules and e-commerce with cultural storytelling features",
      results: "Increased artisan incomes by 47%, documented 24 endangered craft techniques, expanded market reach internationally"
    },
    {
      company: "Oasis Agricultural Cooperative",
      industry: "Date Palm Cultivation",
      challenge: "Maintaining traditional growing practices while improving logistics and market competitiveness",
      solution: "Implemented Odoo Agriculture with specialized palm date tracking, harvest management and quality control",
      results: "Reduced post-harvest losses by 31%, improved premium date grade certification by 28%, increased farmer payments by 22%"
    }
  ];

  const faqs = [
    {
      question: "How do you adapt Odoo implementation to respect Al Ahsa's agricultural traditions?",
      answer: "Our implementation approach for Al Ahsa's agricultural sector begins with in-depth consultations with farm owners and traditional agricultural practitioners to document generations-old farming methods, particularly for date palm cultivation. We configure Odoo Agriculture to incorporate traditional planting calendars, harvest techniques, and quality assessment methods that have been perfected over centuries in the Al Ahsa oasis. Our system preserves traditional agricultural knowledge while introducing efficiency improvements in areas like irrigation scheduling, yield tracking, and market distribution. We develop specialized classification systems for date varieties unique to Al Ahsa and implement quality control processes that respect traditional grading methods while meeting modern market requirements. Throughout implementation, we align system rollout with agricultural seasons and traditional farming cycles to minimize disruption."
    },
    {
      question: "Can your Odoo implementation support traditional craft businesses in Al Ahsa?",
      answer: "Yes, we've developed specialized Odoo configurations specifically for Al Ahsa's traditional craft businesses. Our approach begins with documenting traditional production techniques and workflows, with Odoo customized to support these established methods rather than forcing change. We implement production tracking that accommodates the artisanal nature of traditional crafts, with flexible scheduling that respects the handcrafted quality rather than imposing industrial timelines. For Al Ahsa's distinctive crafts like palm weaving, traditional textiles, and pottery, we create custom inventory classifications and production documentation that preserves cultural knowledge. Our e-commerce implementations include cultural storytelling features that communicate the heritage value of craft products to customers, creating premium market positioning. We also implement knowledge management systems that document traditional techniques as a cultural preservation measure, ensuring these practices are maintained even as businesses modernize."
    },
    {
      question: "How do you handle the transition from traditional paper-based systems to Odoo in Al Ahsa businesses?",
      answer: "Transitioning Al Ahsa businesses from traditional paper-based systems to Odoo requires a carefully balanced approach that we've refined through multiple implementations in the region. We begin with a dual-system period where traditional documentation runs alongside the new digital system, creating confidence as stakeholders see both systems producing the same results. Our training approach emphasizes connections between familiar paper processes and their digital equivalents, using visual mapping to build understanding. For businesses deeply rooted in tradition, we often implement a phased approach where core traditional processes transition last, after peripheral systems have demonstrated value. We also incorporate visual documentation of traditional processes within Odoo, creating systems that preserve business heritage while improving efficiency. Throughout implementation, we engage respected community business leaders as advocates, building broader acceptance of digital transformation while maintaining cultural continuity."
    },
    {
      question: "Does your implementation support the tourism businesses connected to Al Ahsa's UNESCO World Heritage sites?",
      answer: "Absolutely. We've developed specialized Odoo implementations for tourism businesses operating in connection with Al Ahsa's UNESCO World Heritage sites. Our systems balance operational efficiency with authentic cultural representation that enhances visitor experiences. For tour operators, we implement reservation systems that incorporate cultural heritage information and visitor flow management to protect sensitive heritage sites. Our hospitality implementations include cultural experience management features that help properties connect guests with authentic local traditions. We configure inventory and retail operations for businesses selling traditional products to visitors, with storytelling features that communicate cultural significance. Additionally, we implement reporting systems that help businesses demonstrate their contributions to heritage preservation and sustainable tourism practices, which are increasingly important for UNESCO site businesses. Our approach ensures that digital efficiency supports rather than diminishes the authentic cultural experiences that make Al Ahsa's heritage sites globally significant."
    },
    {
      question: "How do you provide training and support that respects Al Ahsa's cultural context?",
      answer: "Our training and support approach for Al Ahsa is deeply rooted in respect for local cultural traditions and learning styles. We deliver all training in Arabic as the primary language, with materials that incorporate local business terminology and concepts. Our training methodology emphasizes relationship-building and group learning, which aligns with Al Ahsa's communal business traditions. We often structure training sessions to incorporate traditional hospitality elements, creating a familiar environment for knowledge sharing. For multi-generational businesses, we develop specialized approaches that respect the wisdom of senior leadership while empowering younger team members who may adapt more quickly to digital tools. We establish support structures that respect traditional business hours and seasonal variations common in Al Ahsa, particularly around agricultural cycles and religious observances. Throughout implementation, we build relationships with local business networks, developing community support resources that create sustainable knowledge ecosystems around the new technology."
    }
  ];

  const locations = [
    { name: "Nairyah", href: "/odoo-implementation-in-nairyah" },
    { name: "Jubail", href: "/odoo-implementation-in-jubail" },
    { name: "Dharan", href: "/odoo-implementation-in-dharan" },
    { name: "Dammam", href: "/odoo-implementation-in-dammam" }
  ];

  const Benefit = ({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) => (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      <div className="w-14 h-14 mb-4 bg-primary/10 rounded-full flex items-center justify-center">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تطبيق أودو في الأحساء | تخطيط موارد المؤسسات الواعي بالتراث | أكيوريت"
          : "Odoo Implementation in Al Ahsa | Heritage-Conscious ERP | Accurate"
        }
        description={language === 'ar'
          ? "تطبيق تخطيط موارد المؤسسات أودو الواعي بالتراث لشركات الأحساء. تمزج حلولنا بين الكفاءة الحديثة واحترام الزراعة التقليدية والحرف والممارسات الثقافية في هذه المنطقة المدرجة في قائمة اليونسكو للتراث العالمي."
          : "Heritage-conscious Odoo ERP implementation for Al Ahsa businesses. Our solutions blend modern efficiency with respect for traditional agriculture, crafts, and cultural practices in this UNESCO World Heritage region."
        }
        keywords={language === 'ar'
          ? [
              "تطبيق أودو الأحساء",
              "تخطيط موارد المؤسسات الواعي بالتراث",
              "إدارة مزارع النخيل",
              "تخطيط موارد المؤسسات للحرف التقليدية",
              "أنظمة الأعمال في مواقع اليونسكو",
              "برمجيات الزراعة الواحية",
              "إدارة التراث الثقافي",
              "الأعمال التقليدية في المنطقة الشرقية"
            ]
          : [
              "Odoo implementation Al Ahsa",
              "Heritage-conscious ERP",
              "Date palm farm management",
              "Traditional crafts ERP",
              "UNESCO site business systems",
              "Oasis agriculture software",
              "Cultural heritage management",
              "Eastern Province traditional business"
            ]
        }
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Breadcrumb Navigation */}
        <div className="bg-gray-50 py-4">
          <div className="container mx-auto">
            <Breadcrumbs 
              items={[
                { 
                  name: <TranslatedText en="Solutions" ar="الحلول" />, 
                  href: "/solutions" 
                },
                { 
                  name: <TranslatedText en="Odoo Implementation" ar="تطبيق أودو" />, 
                  href: "/implementations" 
                },
                { 
                  name: <TranslatedText en="Al Ahsa" ar="الأحساء" />, 
                  href: "/odoo-implementation-in-al-ahsa" 
                }
              ]} 
            />
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "تطبيق أودو في الأحساء"
                  : "Odoo Implementation in Al Ahsa"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات تطبيق تخطيط موارد المؤسسات أودو الواعية بالتراث لمشهد الأعمال الفريد في الأحساء. تحترم حلولنا الممارسات التقليدية مع تحقيق الكفاءة الحديثة للشركات الزراعية والحرفية والسياحية في هذه المنطقة المدرجة في قائمة اليونسكو للتراث العالمي."
                  : "Heritage-conscious Odoo ERP implementation services for Al Ahsa's unique business landscape. Our solutions respect traditional practices while bringing modern efficiency to agricultural, craft, and tourism businesses in this UNESCO World Heritage region."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/implementations" : "/implementations"}>
                    {language === 'ar' ? "استكشاف تطبيقاتنا" : "Explore Our Implementations"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Benefits of Our Al Ahsa Implementation Services</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our implementations are specifically designed to honor Al Ahsa's rich cultural heritage while enhancing business operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefitsData.map((benefit, index) => (
                <Benefit
                  key={index}
                  title={benefit.title}
                  description={benefit.description}
                  icon={benefit.icon}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Heritage-Conscious Implementation Process</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                A balanced approach to implementing Odoo ERP for Al Ahsa businesses, preserving cultural heritage while enhancing operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {implementationProcessSteps.slice(0, 4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
              {implementationProcessSteps.slice(4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Phases Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Implementation Phases</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our cultural heritage-conscious implementation methodology ensures successful Odoo adoption for Al Ahsa businesses.
              </p>
            </div>

            <div className="space-y-10">
              {implementationPhases.map((phase, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 relative border border-gray-100">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="bg-primary text-white w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold mb-4">{phase.title}</h3>
                      <p className="text-gray-700 mb-6">{phase.description}</p>
                      <ul className="space-y-3">
                        {phase.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start">
                            <CheckCircle2 className="h-6 w-6 text-primary mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Success Stories in Al Ahsa</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                How our heritage-conscious Odoo implementations have transformed Al Ahsa businesses while preserving cultural traditions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {caseStudies.map((study, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl">{study.company}</h3>
                  </div>
                  <div className="mb-4">
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {study.industry}
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-md font-semibold mb-2">Challenge:</h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">Solution:</h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">Results:</h4>
                      <p className="text-gray-600">{study.results}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Us for Your Al Ahsa Implementation</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We bring deep cultural understanding and technical expertise to every implementation project in Al Ahsa.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">100+</div>
                <p className="text-gray-700">Heritage Businesses Served</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">12+</div>
                <p className="text-gray-700">Years in Saudi Market</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <p className="text-gray-700">UNESCO Site Businesses</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-gray-700">Arabic-Speaking Experts</p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Implementations Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Implementation Services Throughout Saudi Arabia</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Beyond Al Ahsa, we provide expert Odoo implementation services across the Kingdom
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {locations.map((location, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={location.href}>
                    Odoo Implementation in {location.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Common questions about our heritage-conscious Odoo implementation services in Al Ahsa
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className="flex items-center justify-between gap-4 p-6 bg-gray-50 cursor-pointer">
                      <h3 className="font-semibold text-xl">{faq.question}</h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 bg-white">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-4">Ready to Modernize Your Al Ahsa Business While Honoring Tradition?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our heritage-conscious implementation specialists today to discuss how we can optimize your operations while preserving cultural traditions with a tailored Odoo ERP solution.
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
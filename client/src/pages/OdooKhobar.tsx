import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Store,
  Anchor,
  Factory,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Workflow,
  LineChart,
  Database,
  Lightbulb
} from "lucide-react";

export default function OdooKhobar() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "تحليل العمليات التجارية" : "Business Process Analysis",
      description: language === 'ar' 
        ? "تقييم خبراء لعمليات أعمالك في الخبر لتحديد نقاط الاختناق وفرص التحسين باستخدام أودو ERP."
        : "Expert assessment of your Al Khobar business operations to identify bottlenecks and improvement opportunities with Odoo ERP.",
      icon: <Workflow className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تحليل شامل لسير العمل التجاري الحالي",
        "تحديد أوجه القصور التشغيلية",
        "توصيات تحسين العمليات"
      ] : [
        "Comprehensive analysis of current business workflows",
        "Identification of operational inefficiencies",
        "Process optimization recommendations"
      ]
    },
    {
      id: 2,
      title: language === 'ar' ? "تقييم جاهزية نظام تخطيط موارد المؤسسات" : "ERP Readiness Assessment",
      description: language === 'ar'
        ? "تقييم استعداد مؤسستك في الخبر لتطبيق أودو ERP باستخدام منهجية التقييم المنظمة لدينا."
        : "Evaluate your Al Khobar organization's preparedness for Odoo ERP implementation with our structured assessment methodology.",
      icon: <LineChart className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تقييم البنية التحتية التقنية",
        "تقييم مهارات الفريق",
        "تحليل جاهزية إدارة التغيير"
      ] : [
        "Technical infrastructure evaluation",
        "Team skills assessment",
        "Change management readiness analysis"
      ]
    },
    {
      id: 3,
      title: language === 'ar' ? "اختيار وحدات أودو" : "Odoo Module Selection",
      description: language === 'ar'
        ? "توجيه استراتيجي لاختيار التركيبة الصحيحة من وحدات أودو لاحتياجات عملك المحددة في الخبر."
        : "Strategic guidance on selecting the right combination of Odoo modules for your specific business needs in Al Khobar.",
      icon: <Database className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "توصيات الوحدات القائمة على المتطلبات",
        "تخطيط تكامل الوحدات",
        "تحليل التكلفة والفائدة لخيارات الوحدات"
      ] : [
        "Requirements-based module recommendations",
        "Module integration planning",
        "Cost-benefit analysis of module options"
      ]
    },
    {
      id: 4,
      title: language === 'ar' ? "استراتيجية التطبيق" : "Implementation Strategy",
      description: language === 'ar'
        ? "تطوير خارطة طريق مخصصة لتطبيق أودو لعملك في الخبر مع جداول زمنية ومعالم واضحة."
        : "Develop a tailored Odoo implementation roadmap for your Al Khobar business with clear timelines and milestones.",
      icon: <Lightbulb className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تخطيط التطبيق المرحلي",
        "توجيه تخصيص الموارد",
        "تقييم المخاطر واستراتيجيات التخفيف"
      ] : [
        "Phased implementation planning",
        "Resource allocation guidance",
        "Risk assessment and mitigation strategies"
      ]
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "خبرة خاصة بالصناعة" : "Industry-Specific Expertise",
      description: language === 'ar'
        ? "يفهم استشارونا البيئة التجارية الفريدة للخبر، خاصة في قطاعات النفط والغاز والتصنيع واللوجستيات."
        : "Our consultants understand the unique business environment of Al Khobar, particularly in oil & gas, manufacturing, and logistics sectors.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "تطبيق محلي" : "Localized Implementation",
      description: language === 'ar'
        ? "حلول مصممة خصيصاً لتلبية الأنظمة السعودية وممارسات الأعمال الخاصة بالمنطقة الشرقية."
        : "Solutions tailored to meet Saudi regulations and business practices specific to the Eastern Province.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "دعم ثنائي اللغة" : "Bilingual Support",
      description: language === 'ar'
        ? "يقدم فريقنا في الخبر تواصلاً سلساً باللغتين العربية والإنجليزية طوال مشروعك."
        : "Our Al Khobar team provides seamless communication in both Arabic and English throughout your project.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "شراكة طويلة الأمد" : "Long-term Partnership",
      description: language === 'ar'
        ? "نحن ملتزمون بنجاحك المستمر مع الدعم المحلي والتحسين المستمر بعد التطبيق."
        : "We're committed to your ongoing success with local support and continuous optimization after implementation.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "خدمات النفط والغاز" : "Oil & Gas Services",
      description: language === 'ar'
        ? "تبسيط العمليات لشركات خدمات حقول النفط وموردي المعدات ومقدمي الصيانة في الخبر."
        : "Streamline operations for oil field service companies, equipment suppliers, and maintenance providers in Al Khobar.",
      icon: <Anchor className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التصنيع" : "Manufacturing",
      description: language === 'ar'
        ? "تحسين الإنتاج والمخزون وسلسلة التوريد لشركات التصنيع في المدينة الصناعية للخبر."
        : "Optimize production, inventory, and supply chain for manufacturing businesses in the industrial city of Al Khobar.",
      icon: <Factory className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التجزئة والتوزيع" : "Retail & Distribution",
      description: language === 'ar'
        ? "تعزيز إدارة المخزون ونقاط البيع وعمليات التجارة الإلكترونية لشركات التجزئة في الخبر."
        : "Enhance inventory management, POS, and e-commerce operations for Al Khobar's retail businesses.",
      icon: <Store className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "الخدمات المهنية" : "Professional Services",
      description: language === 'ar'
        ? "تبسيط إدارة المشاريع والفوترة وتفاعل العملاء لشركات الاستشارات في الخبر."
        : "Streamline project management, billing, and client engagement for consulting firms in Al Khobar.",
      icon: <Building2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const statistics = [
    {
      value: "100+",
      label: language === 'ar' ? "تطبيقات أودو" : "Odoo Implementations",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      value: "12+",
      label: language === 'ar' ? "سنوات كشريك أودو" : "Years as Odoo Partner",
      icon: <Calendar className="h-6 w-6 text-primary" />
    },
    {
      value: "100+",
      label: language === 'ar' ? "عملاء راضون" : "Happy Clients",
      icon: <Users className="h-6 w-6 text-primary" />
    },
    {
      value: "15+",
      label: language === 'ar' ? "خبراء أودو معتمدون" : "Certified Odoo Experts",
      icon: <ShieldCheck className="h-6 w-6 text-primary" />
    }
  ];
  
  const cities = [
    { name: "Riyadh", href: "/locations/odoo-riyadh" },
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: language === 'ar' 
        ? "ما الذي يجعل خدمات استشارات أودو الخاصة بكم فريدة لشركات الخبر؟"
        : "What makes your Odoo consultation services unique for Al Khobar businesses?",
      answer: language === 'ar'
        ? "تتميز خدماتنا الاستشارية لشركات الخبر بفهمنا العميق للنظام البيئي الصناعي المحلي، خاصة قطاع النفط والغاز وصناعات التصنيع السائدة في المنطقة. لدينا مستشارون يعيشون ويعملون في المنطقة الشرقية، مما يوفر خبرة محلية لا مثيل لها مع معايير تطبيق أودو الدولية. بالإضافة إلى ذلك، نقدم استشارات ثنائية اللغة باللغتين العربية والإنجليزية، مما يضمن التواصل الواضح طوال مشروعك."
        : "Our consultation services for Al Khobar businesses stand out due to our deep understanding of the local industrial ecosystem, especially the oil & gas sector and manufacturing industries prevalent in the area. We have consultants who live and work in the Eastern Province, providing unmatched local expertise combined with international Odoo implementation standards. Additionally, we offer bilingual consultations in both Arabic and English, ensuring clear communication throughout your project."
    },
    {
      question: language === 'ar'
        ? "كم من الوقت تستغرق استشارة أودو عادة للشركات في الخبر؟"
        : "How long does an Odoo consultation typically take for businesses in Al Khobar?",
      answer: language === 'ar'
        ? "بالنسبة لمعظم الشركات في الخبر، تستغرق عملية الاستشارة الأولية لدينا 2-3 أسابيع، والتي تشمل تحليل العمليات التجارية وجمع المتطلبات وتصميم الحلول. يمكن أن يختلف الجدول الزمني بناءً على حجم عملك وتعقيده. بالنسبة لشركات خدمات النفط والغاز أو شركات التصنيع ذات العمليات المعقدة، قد تمتد مرحلة الاستشارة إلى 3-4 أسابيع لضمان التقاط جميع المتطلبات الخاصة بالصناعة واحتياجات الامتثال التنظيمي."
        : "For most businesses in Al Khobar, our initial consultation process takes 2-3 weeks, which includes business process analysis, requirements gathering, and solution design. The timeline can vary based on your business size and complexity. For oil & gas service companies or manufacturing businesses with complex operations, the consultation phase might extend to 3-4 weeks to ensure we capture all industry-specific requirements and regulatory compliance needs."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون خدمات استشارية في الموقع في الخبر؟"
        : "Do you provide on-site consultation services in Al Khobar?",
      answer: language === 'ar'
        ? "نعم، نقدم خدمات استشارية في الموقع وعن بُعد للشركات في الخبر. يمكن لفريقنا المحلي إجراء اجتماعات شخصية وورش عمل وتقييمات في مرافقكم. هذا مفيد بشكل خاص لشركات التصنيع أو الشركات ذات العمليات المعقدة حيث توفر مراقبة سير العمل مباشرة رؤى مهمة. نقدم أيضاً نهجاً مختلطة مع مزيج من الجلسات في الموقع وعن بُعد لتحسين الفعالية والكفاءة."
        : "Yes, we offer both on-site and remote consultation services for businesses in Al Khobar. Our local team can conduct in-person meetings, workshops, and assessments at your facility. This is particularly valuable for manufacturing businesses or companies with complex operations where observing workflows firsthand provides important insights. We also offer hybrid approaches with a mix of on-site and remote sessions to optimize both effectiveness and efficiency."
    },
    {
      question: language === 'ar'
        ? "هل يمكنكم المساعدة في الأنظمة السعودية مثل هيئة الزكاة والضريبة والجمارك في تطبيق أودو؟"
        : "Can you help with Saudi-specific regulations like ZATCA in our Odoo implementation?",
      answer: language === 'ar'
        ? "بالطبع. يتخصص فريقنا في الخبر في ضمان توافق تطبيقات أودو مع جميع الأنظمة السعودية، بما في ذلك متطلبات الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك. لدينا خبرة واسعة في تطبيق أودو للشركات في المنطقة الشرقية التي تحتاج إلى تلبية هذه المعايير التنظيمية. يبقى مستشارونا محدثين بأحدث التغييرات التنظيمية ويمكنهم تكوين نظام أودو الخاص بك لضمان الامتثال الكامل مع الحفاظ على الكفاءة التشغيلية."
        : "Absolutely. Our Al Khobar team specializes in ensuring Odoo implementations comply with all Saudi regulations, including ZATCA e-invoicing requirements. We have extensive experience implementing Odoo for companies in the Eastern Province that need to meet these regulatory standards. Our consultants stay updated on the latest regulatory changes and can configure your Odoo system to ensure full compliance while maintaining operational efficiency."
    },
    {
      question: language === 'ar'
        ? "ماذا يحدث بعد اكتمال مرحلة الاستشارة؟"
        : "What happens after the consultation phase is complete?",
      answer: language === 'ar'
        ? "بعد مرحلة الاستشارة، نقدم لك اقتراح تطبيق شامل مصمم خصيصاً لعملك في الخبر، بما في ذلك وحدات أودو الموصى بها ومتطلبات التخصيص والجدول الزمني للتطبيق وتفاصيل الاستثمار. إذا اخترت المتابعة، ننتقل بسلاسة إلى مرحلة التطبيق مع نفس المستشارين الذين أجروا تقييمك الأولي، مما يضمن الاستمرارية والاحتفاظ بالمعرفة. نقدم أيضاً نماذج مشاركة مرنة، بما في ذلك التطبيقات المرحلية التي تتماشى مع أولويات عملك واعتبارات الميزانية."
        : "Following the consultation phase, we provide you with a comprehensive implementation proposal tailored to your Al Khobar business, including recommended Odoo modules, customization requirements, implementation timeline, and investment details. If you choose to proceed, we seamlessly transition to the implementation phase with the same consultants who conducted your initial assessment, ensuring continuity and knowledge retention. We also offer flexible engagement models, including phased implementations that align with your business priorities and budget considerations."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في الخبر | خدمات أودو المتخصصة | أكيوريت"
          : "Odoo Consultation in Al Khobar | Expert Odoo Services | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة في الخبر. يقدم مستشارونا المحليون حلول تخطيط موارد المؤسسات المخصصة لشركات النفط والغاز والتصنيع والتجزئة في المنطقة الشرقية."
          : "Expert Odoo consultation services in Al Khobar. Our local consultants provide tailored ERP solutions for oil & gas, manufacturing, and retail businesses in the Eastern Province."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو الخبر",
              "استشاريو أودو المنطقة الشرقية",
              "تخطيط موارد المؤسسات الخبر",
              "حلول تخطيط موارد المؤسسات للنفط والغاز",
              "تخطيط موارد المؤسسات للتصنيع الخبر",
              "شريك أودو المملكة العربية السعودية",
              "تحسين عمليات الأعمال",
              "تخطيط موارد المؤسسات متوافق مع هيئة الزكاة والضريبة والجمارك",
              "أودو المنطقة الشرقية"
            ]
          : [
              "Odoo consultation Al Khobar", 
              "Odoo consultants Eastern Province", 
              "ERP Al Khobar", 
              "Oil & gas ERP solutions", 
              "Manufacturing ERP Al Khobar", 
              "Odoo partner Saudi Arabia", 
              "Business process optimization", 
              "ZATCA compliant ERP",
              "Odoo Eastern Province"
            ]
        }
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "استشارات أودو في الخبر"
                  : "Odoo Consultation in Al Khobar"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو لتخطيط موارد المؤسسات المتخصصة مخصصة للشركات في الخبر والمنطقة الشرقية. يقدم مستشارونا المحليون توجيهات استراتيجية لتحسين عملياتك من خلال حلول أودو المصممة خصيصًا."
                  : "Expert Odoo ERP consultation services customized for businesses in Al Khobar and the Eastern Province. Our local consultants provide strategic guidance to optimize your operations with tailored Odoo solutions."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/services" : "/services"}>
                    {language === 'ar' ? "استكشاف خدماتنا" : "Explore Our Services"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "لماذا تختار استشارات أودو لدينا في الخبر"
                  : "Why Choose Our Odoo Consultation in Al Khobar"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نقدم خدمات استشارات أودو مخصصة تتناول البيئة التجارية الفريدة في الخبر والمنطقة الشرقية."
                  : "We deliver tailored Odoo consultation services that address the unique business environment in Al Khobar and the Eastern Province."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      {benefit.icon}
                    </div>
                    <h3 className="font-bold text-xl text-[#000000]">{benefit.title}</h3>
                  </div>
                  <p className="text-gray-700 text-lg">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Services Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا في الخبر"
                  : "Our Odoo Consultation Services in Al Khobar"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارية شاملة لمساعدة عملك في الخبر على تحقيق أقصى قيمة من أودو ERP."
                  : "Comprehensive consultation services to help your Al Khobar business maximize value from Odoo ERP."
                }
              </p>
            </div>
            
            <div className="space-y-16 max-w-4xl mx-auto">
              {consultationServices.map((service) => (
                <div key={service.id} className={`bg-white rounded-xl p-8 relative overflow-hidden hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="flex flex-col items-center gap-6">
                    <div className="flex-shrink-0 transform scale-125 mb-2 bg-primary/10 rounded-full p-3">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                        {service.id}. {service.title}
                      </h3>
                      <p className={`text-gray-700 mb-6 text-lg max-w-2xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                        {service.description}
                      </p>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          {service.features.map((feature, idx) => (
                            <li key={idx} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                              <CheckCircle2 className={`h-5 w-5 text-primary mt-0.5 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "الصناعات التي نخدمها في الخبر"
                  : "Industries We Serve in Al Khobar"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا مصممة خصيصاً لتلبية الاحتياجات المحددة للصناعات الرئيسية في الخبر."
                  : "Our Odoo consultation services are tailored to meet the specific needs of key industries in Al Khobar."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {industries.map((industry, index) => (
                <div key={index} className={`bg-gray-50 rounded-lg p-8 hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                    {industry.icon}
                  </div>
                  <h3 className={`font-bold text-xl text-[#000000] mb-3 ${language === 'ar' ? 'text-center' : ''}`}>
                    {industry.name}
                  </h3>
                  <p className={`text-gray-700 text-base ${language === 'ar' ? 'text-center' : ''}`}>
                    {industry.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "شريك أودو الفضي المعتمد"
                  : "Certified Odoo Silver Partner"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "مع خبرة تزيد عن عقد في تطبيق حلول أودو ERP في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة ومتوافقة مع هيئة الزكاة والضريبة والجمارك للشركات في جميع أنحاء المملكة."
                  : "With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 max-w-4xl mx-auto">
              {statistics.map((stat, index) => (
                <div key={index} className={`bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-center' : ''}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Other Cities Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات أودو لدينا في جميع أنحاء المملكة العربية السعودية"
                  : "Our Odoo Services Throughout Saudi Arabia"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "إلى جانب الخبر، نقدم خدمات استشارات أودو المتخصصة في جميع أنحاء المملكة العربية السعودية"
                  : "Beyond Al Khobar, we provide expert Odoo consultation services across Saudi Arabia"
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {cities.map((city, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={city.href}>
                    {language === 'ar' ? `خدمات أودو في ${city.name}` : `Odoo Services in ${city.name}`}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className={`container mx-auto px-4 max-w-5xl ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "الأسئلة الشائعة"
                  : "Frequently Asked Questions"
                }
              </h2>
              <p className={`text-xl text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "أسئلة شائعة حول خدمات استشارات أودو لدينا في الخبر"
                  : "Common questions about our Odoo consultation services in Al Khobar"
                }
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className={`flex items-center gap-4 p-6 bg-white cursor-pointer ${language === 'ar' ? 'justify-between flex-row-reverse' : 'justify-between'}`}>
                      <h3 className={`font-semibold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                        {faq.question}
                      </h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 pt-2 bg-white">
                      <p className={`text-gray-600 text-lg ${language === 'ar' ? 'text-right' : ''}`}>
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "جدولة استشارة أودو في الخبر"
                : "Schedule Your Odoo Consultation in Al Khobar"
              }
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "هل أنت مستعد لتحويل عملك باستخدام أودو ERP؟ مستشارونا في الخبر مستعدون لمساعدتك في تحسين عملياتك."
                : "Ready to transform your business with Odoo ERP? Our Al Khobar consultants are ready to help you optimize your operations."
              }
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
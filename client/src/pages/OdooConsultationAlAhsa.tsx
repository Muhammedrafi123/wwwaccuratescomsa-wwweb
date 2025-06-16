import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Leaf,
  Factory,
  PackageSearch,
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

export default function OdooConsultationAlAhsa() {
  const { language } = useLanguage();
  
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "حلول الأعمال الزراعية" : "Agricultural Business Solutions",
      description: language === 'ar'
        ? "تطبيقات أودو المتخصصة للشركات الزراعية في الأحساء ومزارع التمور وشركات تجهيز الأغذية."
        : "Specialized Odoo implementations for Al Ahsa's agricultural businesses, date farms, and food processing companies.",
      icon: <Leaf className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تخطيط وإدارة المحاصيل",
        "تحسين سلسلة التوريد الزراعية",
        "تتبع الحصاد ومراقبة الجودة"
      ] : [
        "Crop planning and management",
        "Agricultural supply chain optimization",
        "Harvest tracking and quality control"
      ]
    },
    {
      id: 2,
      title: language === 'ar' ? "تحديث الصناعات التقليدية" : "Traditional Industries Modernization",
      description: language === 'ar'
        ? "حلول التحول الرقمي للصناعات التقليدية في الأحساء، تجمع بين الحفاظ على التراث والكفاءة الحديثة."
        : "Digital transformation solutions for Al Ahsa's traditional industries, combining heritage preservation with modern efficiency.",
      icon: <Factory className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة الإنتاج الحرفي",
        "مراقبة مخزون الحرف التقليدية",
        "تسويق المنتجات التراثية"
      ] : [
        "Artisanal production management",
        "Traditional crafts inventory control",
        "Heritage product marketing"
      ]
    },
    {
      id: 3,
      title: language === 'ar' ? "إدارة السياحة والضيافة" : "Tourism & Hospitality Management",
      description: language === 'ar'
        ? "حلول أودو المخصصة للشركات التي تخدم قطاع السياحة المتنامي في الأحساء ومواقع التراث العالمي لليونسكو."
        : "Tailored Odoo solutions for businesses serving Al Ahsa's growing tourism sector and UNESCO World Heritage sites.",
      icon: <Briefcase className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة عمليات السياحة",
        "تحسين تجربة الزوار",
        "تنسيق خدمات المواقع التراثية"
      ] : [
        "Tour operation management",
        "Visitor experience optimization",
        "Heritage site service coordination"
      ]
    },
    {
      id: 4,
      title: language === 'ar' ? "تحليل العمليات التجارية" : "Business Process Analysis",
      description: language === 'ar'
        ? "تقييم خبير لعمليات أعمالك في الأحساء لتحديد الاختناقات وفرص التحسين مع نظام أودو لتخطيط موارد المؤسسات."
        : "Expert assessment of your Al Ahsa business operations to identify bottlenecks and improvement opportunities with Odoo ERP.",
      icon: <FileSearch className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تحليل شامل لسير العمل",
        "تحديد أوجه القصور التشغيلية",
        "توصيات تحسين العمليات"
      ] : [
        "Comprehensive workflow analysis",
        "Identification of operational inefficiencies",
        "Process optimization recommendations"
      ]
    },
    {
      id: 5,
      title: language === 'ar' ? "أنظمة إدارة التجزئة" : "Retail Management Systems",
      description: language === 'ar'
        ? "حلول أودو المتخصصة لنقاط البيع والمخزون لشركات التجزئة والمراكز التجارية في الأحساء."
        : "Specialized Odoo POS and inventory solutions for Al Ahsa's retail businesses and shopping centers.",
      icon: <PackageSearch className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تخصيص نقطة البيع",
        "تحسين المخزون والمستودعات",
        "تكامل برنامج ولاء العملاء"
      ] : [
        "Point of Sale customization",
        "Inventory and warehouse optimization",
        "Customer loyalty program integration"
      ]
    },
    {
      id: 6,
      title: language === 'ar' ? "تكامل المالية والمحاسبة" : "Financial & Accounting Integration",
      description: language === 'ar'
        ? "إرشادات خبيرة لتحسين العمليات المالية لشركات الأحساء مع محاسبة أودو."
        : "Expert guidance on optimizing financial operations for Al Ahsa businesses with Odoo Accounting.",
      icon: <CircleDollarSign className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "الامتثال لمعايير المحاسبة السعودية",
        "تكوينات تكامل البنوك",
        "أتمتة التقارير المالية"
      ] : [
        "Saudi accounting standards compliance",
        "Banking integration configurations",
        "Financial reporting automation"
      ]
    }
  ];

  const consultationProcess = [
    {
      id: 1,
      title: language === 'ar' ? "تقييم الاحتياجات الأولية" : "Initial Needs Assessment",
      description: language === 'ar'
        ? "نبدأ بفهم عمليات أعمالك في الأحساء والتحديات والأهداف من خلال مناقشات وتقييمات مفصلة."
        : "We begin by understanding your Al Ahsa business operations, challenges, and goals through detailed discussions and evaluations.",
      icon: <ClipboardList className="h-8 w-8 text-primary" />
    },
    {
      id: 2,
      title: language === 'ar' ? "رسم الحلول" : "Solution Mapping",
      description: language === 'ar'
        ? "يقوم مستشارونا بربط متطلباتك بقدرات أودو، وتحديد الوحدات والتكوينات الأمثل لأعمالك في الأحساء."
        : "Our consultants map your requirements to Odoo's capabilities, identifying the optimal modules and configurations for your Al Ahsa business.",
      icon: <PackageSearch className="h-8 w-8 text-primary" />
    },
    {
      id: 3,
      title: language === 'ar' ? "تطوير خارطة الطريق" : "Roadmap Development",
      description: language === 'ar'
        ? "نضع خطة تنفيذ مفصلة مع جداول زمنية ومعالم ومتطلبات الموارد المحددة لاحتياجات عملك."
        : "We create a detailed implementation plan with timelines, milestones, and resource requirements specific to your business needs.",
      icon: <Bot className="h-8 w-8 text-primary" />
    },
    {
      id: 4,
      title: language === 'ar' ? "تحليل العائد على الاستثمار" : "ROI Analysis",
      description: language === 'ar'
        ? "يقدم فريقنا تحليلاً شاملاً للعوائد والفوائد المتوقعة من تطبيق أودو في الأحساء."
        : "Our team provides a comprehensive analysis of expected returns and benefits from your Odoo implementation in Al Ahsa.",
      icon: <CircleDollarSign className="h-8 w-8 text-primary" />
    },
    {
      id: 5,
      title: language === 'ar' ? "تقييم الفريق" : "Team Assessment",
      description: language === 'ar'
        ? "نقيم جاهزية فريقك واحتياجات التدريب لضمان انتقال سلس إلى نظام أودو."
        : "We evaluate your team's readiness and training needs to ensure a smooth transition to the Odoo system.",
      icon: <UserCheck className="h-8 w-8 text-primary" />
    },
    {
      id: 6,
      title: language === 'ar' ? "اختيار شريك التنفيذ" : "Implementation Partner Selection",
      description: language === 'ar'
        ? "عند الحاجة، نساعدك في اختيار شريك التنفيذ المناسب من شبكتنا من المحترفين المعتمدين الذين يخدمون الأحساء."
        : "If needed, we help you select the right implementation partner from our network of certified professionals serving Al Ahsa.",
      icon: <UserCog className="h-8 w-8 text-primary" />
    }
  ];

  const nearbyLocations = [
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Al Khobar", href: "/locations/odoo-khobar" },
    { name: "Dhahran", href: "/odoo-consultation-in-dhahran" },
    { name: "Qatif", href: "/odoo-consultation-in-qatif" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: language === 'ar'
        ? "ما هي استشارات أودو ولماذا أحتاجها لأعمالي في الأحساء؟"
        : "What is Odoo Consultation and why do I need it for my business in Al Ahsa?",
      answer: language === 'ar'
        ? "استشارات أودو هي خدمة مهنية تساعد الشركات على تحديد أفضل الطرق لتطبيق نظام أودو لتخطيط موارد المؤسسات لتلبية احتياجاتها المحددة. بالنسبة لشركات الأحساء، فهي ضرورية لأنها تضمن حصولك على حل مخصص يعالج التحديات التشغيلية الفريدة، ويحسن سير العمل، ويزيد من عائد الاستثمار في أودو، خاصة للشركات الزراعية والصناعات التقليدية وقطاعات السياحة السائدة في المنطقة."
        : "Odoo Consultation is a professional service that helps businesses identify the best ways to implement Odoo ERP to meet their specific needs. For Al Ahsa businesses, it's essential as it ensures you get a tailored solution that addresses your unique operational challenges, optimizes your workflows, and maximizes your return on investment in Odoo, especially for agricultural businesses, traditional industries, and tourism sectors prevalent in the region."
    },
    {
      question: language === 'ar'
        ? "كم من الوقت تستغرق عملية استشارات أودو لشركة في الأحساء؟"
        : "How long does the Odoo consultation process take for a business in Al Ahsa?",
      answer: language === 'ar'
        ? "تختلف مدة الاستشارة حسب حجم وتعقيد عملك. بالنسبة لمعظم الشركات الصغيرة والمتوسطة في الأحساء، تستغرق الاستشارة الأولية عادة من أسبوع إلى أسبوعين. قد تتطلب المؤسسات الكبيرة من 3-4 أسابيع للحصول على تقييم شامل. هدفنا هو أن نكون شاملين مع احترام قيود وقتك."
        : "The consultation duration varies depending on your business size and complexity. For most small to medium businesses in Al Ahsa, the initial consultation typically takes 1-2 weeks. Larger enterprises may require 3-4 weeks for a comprehensive assessment. Our goal is to be thorough while respecting your time constraints."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون مستشارين يتحدثون العربية لمشاريع أودو في الأحساء؟"
        : "Do you provide Arabic-speaking consultants for Odoo projects in Al Ahsa?",
      answer: language === 'ar'
        ? "نعم، لدينا فريق من المستشارين ثنائيي اللغة يتقنون العربية والإنجليزية. هذا يضمن التواصل الواضح طوال عملية الاستشارة ويساعدنا على فهم المصطلحات والممارسات التجارية الفريدة في الأحساء بشكل أفضل. خبرتنا المحلية مجتمعة مع القدرات ثنائية اللغة تجعل خدمات الاستشارة لدينا فعالة بشكل خاص للشركات في المنطقة."
        : "Yes, we have a team of bilingual consultants fluent in both Arabic and English. This ensures clear communication throughout the consultation process and helps us better understand the unique business terminology and practices in Al Ahsa. Our local expertise combined with bilingual capabilities makes our consultation services particularly effective for businesses in the region."
    },
    {
      question: language === 'ar'
        ? "كم تكلف استشارات أودو لشركات الأحساء؟"
        : "How much does Odoo consultation cost for Al Ahsa businesses?",
      answer: language === 'ar'
        ? "رسوم الاستشارة لدينا منظمة بناءً على نطاق وتعقيد احتياجات عملك. للشركات الصغيرة في الأحساء، نقدم حزم استشارية مبسطة تبدأ من 5,000 ريال سعودي. للمؤسسات المتوسطة والكبيرة ذات المتطلبات الأكثر تعقيداً، نقدم عروض أسعار مخصصة بعد اجتماع استكشافي أولي. نحن ملتزمون بتقديم قيمة تتجاوز الاستثمار في خدمات الاستشارة لدينا."
        : "Our consultation fees are structured based on the scope and complexity of your business needs. For small businesses in Al Ahsa, we offer streamlined consultation packages starting from SAR 5,000. For medium to large enterprises with more complex requirements, we provide customized quotes after an initial discovery meeting. We're committed to delivering value that exceeds the investment in our consultation services."
    },
    {
      question: language === 'ar'
        ? "ما الذي يجعل خدمات استشارات أودو لديكم فريدة لشركات الأحساء؟"
        : "What makes your Odoo consultation services unique for Al Ahsa businesses?",
      answer: language === 'ar'
        ? "تتميز خدمات الاستشارة لدينا لشركات الأحساء بفهمنا العميق للنظام البيئي الزراعي المحلي والصناعات التقليدية وقطاع السياحة. لدينا مستشارون يفهمون التحديات الفريدة للشركات في الأحساء، من مزارع التمور إلى الحرف التقليدية وعمليات السياحة التراثية. بالإضافة إلى ذلك، نقدم استشارات ثنائية اللغة ولدينا خبرة في المتطلبات التنظيمية المحددة التي تؤثر على الشركات في المنطقة."
        : "Our consultation services for Al Ahsa businesses stand out due to our deep understanding of the local agricultural ecosystem, traditional industries, and tourism sector. We have consultants who understand the unique challenges of businesses in Al Ahsa, from date farms to traditional crafts and heritage tourism operations. Additionally, we offer bilingual consultations and have experience with the specific regulatory requirements affecting businesses in the region."
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Consultation in Al Ahsa | Expert Odoo ERP Consultants"
        description="Professional Odoo consultation services in Al Ahsa. Our expert consultants analyze your business needs and provide tailored Odoo ERP solutions for agricultural businesses, traditional industries, and tourism operations in the Al Ahsa region."
        keywords={[
          "Odoo Consultation Al Ahsa",
          "ERP Consultants Al Ahsa",
          "Odoo Agricultural Solutions",
          "Business Consultation Al Ahsa",
          "Odoo Tourism Management",
          "Traditional Industries ERP",
          "Odoo Implementation Eastern Province",
          "Al Ahsa Digital Transformation"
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
                  name: <TranslatedText en="Al Ahsa" ar="الأحساء" />, 
                  href: "/odoo-consultation-in-al-ahsa" 
                }
              ]} 
            />
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-24">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'text-center' : ''}`}>
              <h1 className="text-4xl md:text-5xl font-black mb-6">
                <TranslatedText
                  en="Odoo Consultation Services in Al Ahsa"
                  ar="خدمات استشارات أودو في الأحساء"
                />
              </h1>
              <p className="text-lg md:text-xl mb-8 leading-relaxed">
                <TranslatedText
                  en="Expert Odoo ERP consultation tailored for Al Ahsa's agricultural businesses, traditional industries, and tourism sector. Our certified consultants help optimize your operations with Odoo's powerful business management solutions."
                  ar="استشارات متخصصة في نظام أودو لإدارة موارد المؤسسات مصممة خصيصًا للشركات الزراعية والصناعات التقليدية وقطاع السياحة في الأحساء. يساعد مستشارونا المعتمدون في تحسين عملياتك باستخدام حلول أودو القوية لإدارة الأعمال."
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
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-center' : ''}`}>
              <Badge className="mb-4 text-sm font-medium px-4 py-1">
                <TranslatedText
                  en="SPECIALIZED FOR AL AHSA"
                  ar="متخصص للأحساء"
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
                  en="Comprehensive Odoo consultation services designed specifically for businesses operating in Al Ahsa and the surrounding region."
                  ar="خدمات استشارات أودو الشاملة المصممة خصيصًا للشركات العاملة في الأحساء والمنطقة المحيطة بها."
                />
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {consultationServices.map((service) => (
                <Card key={service.id} className="border border-gray-200 hover:border-primary hover:shadow-md transition-all overflow-hidden">
                  <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className="p-2 bg-primary bg-opacity-10 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                      {service.icon}
                    </div>
                    <h3 className={`text-xl font-bold text-black mb-3 ${language === 'ar' ? 'text-right' : ''}`}>{service.title}</h3>
                    <p className={`text-gray-600 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <CheckCircle2 className={`h-5 w-5 text-primary shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                          <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>{feature}</span>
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
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-center' : ''}`}>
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
                  en="Our structured methodology ensures we deliver comprehensive, actionable insights for your Al Ahsa business."
                  ar="تضمن منهجيتنا المنظمة تقديم رؤى شاملة وقابلة للتنفيذ لعملك في الأحساء."
                />
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {consultationProcess.map((step) => (
                <div key={step.id} className={`bg-white p-6 rounded-lg border border-gray-200 flex flex-col h-full ${language === 'ar' ? 'text-right' : ''}`}>
                  <div className={`mb-4 flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                      {step.icon}
                    </div>
                    <span className="text-primary font-bold text-lg">
                      {language === 'ar' ? `الخطوة ${step.id}` : `Step ${step.id}`}
                    </span>
                  </div>
                  <h3 className={`text-xl font-bold text-black mb-3 ${language === 'ar' ? 'text-right' : ''}`}>{step.title}</h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Services Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-center' : ''}`}>
              <Badge className="mb-4 text-sm font-medium px-4 py-1">
                <TranslatedText
                  en="REGIONAL COVERAGE"
                  ar="التغطية الإقليمية"
                />
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                <TranslatedText
                  en="Serving Al Ahsa and Beyond"
                  ar="خدمة الأحساء وما بعدها"
                />
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                <TranslatedText
                  en="Our consultation services extend throughout Al Ahsa and neighboring areas in the Eastern Province."
                  ar="تمتد خدمات الاستشارات لدينا في جميع أنحاء الأحساء والمناطق المجاورة في المنطقة الشرقية."
                />
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Tabs defaultValue="main" className="w-full">
                <TabsList className="grid grid-cols-2 w-full mb-8">
                  <TabsTrigger value="main">
                    <TranslatedText
                      en="Al Ahsa Focus Areas"
                      ar="مناطق التركيز في الأحساء"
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
                      <span>Hofuf</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Mubarraz</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al Oyun</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al Omran</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al-Jafr</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al Kilabiyah</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al Taraf</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span>Al Hulah</span>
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
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-center' : ''}`}>
              <Badge className="mb-4">
                <TranslatedText
                  en="FREQUENTLY ASKED QUESTIONS"
                  ar="الأسئلة المتكررة"
                />
              </Badge>
              <h2 className={`text-3xl md:text-4xl font-bold text-black mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                <TranslatedText
                  en="Common Questions About Odoo Consultation in Al Ahsa"
                  ar="أسئلة شائعة حول استشارات أودو في الأحساء"
                />
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className={`font-semibold text-lg ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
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
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl md:text-4xl font-bold text-white mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                <TranslatedText
                  en="Ready to Transform Your Al Ahsa Business with Odoo?"
                  ar="هل أنت مستعد لتحويل عملك في الأحساء مع أودو؟"
                />
              </h2>
              <p className={`text-xl text-white mb-8 opacity-90 ${language === 'ar' ? 'text-center' : ''}`}>
                <TranslatedText
                  en="Contact our experts today for a personalized consultation tailored to your business needs."
                  ar="تواصل مع خبرائنا اليوم للحصول على استشارة مخصصة تناسب احتياجات عملك."
                />
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 text-base">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    <TranslatedText
                      en="Schedule a Consultation"
                      ar="جدولة استشارة"
                    />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-base">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    <Phone className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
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
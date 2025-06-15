import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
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
  Blocks,
  ChevronDown,
  Factory,
  Briefcase,
  LandPlot,
  BookOpen
} from "lucide-react";

export default function OdooHafuf() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "حلول الأعمال الزراعية" : "Agricultural Business Solutions",
      description: language === 'ar'
        ? "تطبيقات أودو المتخصصة للشركات الزراعية في الأحساء ومزارع التمور وشركات تجهيز الأغذية."
        : "Specialized Odoo implementations for Al-Ahsa's agricultural businesses, date farms, and food processing companies.",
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
        ? "حلول التحول الرقمي للصناعات التقليدية في الهفوف، تجمع بين الحفاظ على التراث والكفاءة الحديثة."
        : "Digital transformation solutions for Hafuf's traditional industries, combining heritage preservation with modern efficiency.",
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
        : "Tailored Odoo solutions for businesses serving Al-Ahsa's growing tourism sector and UNESCO World Heritage sites.",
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
      title: language === 'ar' ? "خدمات التعليم والحكومة" : "Education & Government Services",
      description: language === 'ar'
        ? "تطبيقات تخطيط موارد المؤسسات المخصصة للمؤسسات التعليمية ومنظمات الخدمات الحكومية في الهفوف."
        : "Customized ERP implementations for Hafuf's educational institutions and government service organizations.",
      icon: <BookOpen className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة المؤسسات الأكاديمية",
        "إدارة الطلاب وأعضاء هيئة التدريس",
        "تحسين عمليات الخدمات الحكومية"
      ] : [
        "Academic institution management",
        "Student and faculty administration",
        "Government service process optimization"
      ]
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "فهم الثقافة المحلية" : "Local Cultural Understanding",
      description: language === 'ar'
        ? "يفهم مستشارونا البيئة الثقافية والتجارية الفريدة لمنطقة الأحساء."
        : "Our consultants understand the unique cultural and business environment of Al-Ahsa region.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "الخبرة الزراعية" : "Agricultural Expertise",
      description: language === 'ar'
        ? "المعرفة المتخصصة في الأنظمة التي تدعم زراعة التمور والأعمال الزراعية المحورية لاقتصاد الهفوف."
        : "Specialized knowledge in systems that support date farming and agricultural businesses central to Hafuf's economy.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "التركيز على الحفاظ على التراث" : "Heritage Preservation Focus",
      description: language === 'ar'
        ? "حلول توازن بين التحديث والحفاظ على الممارسات التجارية التقليدية المهمة للمنطقة."
        : "Solutions that balance modernization with preservation of traditional business practices important to the region.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "الارتباط بالمجتمع المحلي" : "Local Community Connection",
      description: language === 'ar'
        ? "علاقات قوية مع شبكات الأعمال المحلية وفهم الأولويات الاقتصادية الإقليمية."
        : "Strong relationships with local business networks and understanding of regional economic priorities.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "الزراعة وإنتاج الأغذية" : "Agriculture & Food Production",
      description: language === 'ar'
        ? "حلول مخصصة لمزارع التمور والشركات الزراعية وشركات تجهيز الأغذية في واحة الأحساء."
        : "Tailored solutions for date farms, agricultural businesses, and food processing companies in Al-Ahsa oasis.",
      icon: <Tractor className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "الحرف التقليدية والتصنيع" : "Traditional Crafts & Manufacturing",
      description: language === 'ar'
        ? "أنظمة تخطيط موارد المؤسسات التي تدعم الصناعات التقليدية والإنتاج الحرفي والتصنيع المحلي في الهفوف."
        : "ERP systems supporting traditional industries, artisanal production, and local manufacturing in Hafuf.",
      icon: <Factory className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "السياحة والتراث" : "Tourism & Heritage",
      description: language === 'ar'
        ? "برمجيات متخصصة للشركات التي تخدم زوار مواقع التراث العالمي لليونسكو والمعالم الثقافية في الأحساء."
        : "Specialized software for businesses serving visitors to Al-Ahsa's UNESCO World Heritage sites and cultural attractions.",
      icon: <LandPlot className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التجزئة والتوزيع" : "Retail & Distribution",
      description: language === 'ar'
        ? "حلول شاملة لشركات التجزئة والأسواق وشركات التوزيع الإقليمية في الهفوف."
        : "Comprehensive solutions for Hafuf's retail businesses, markets, and regional distribution companies.",
      icon: <Store className="h-6 w-6 text-primary" />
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
    { name: "Al Khobar", href: "/locations/odoo-khobar" },
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: language === 'ar'
        ? "كيف تدعم تطبيقات أودو لديكم الشركات الزراعية في الهفوف والأحساء؟"
        : "How do your Odoo implementations support agricultural businesses in Hafuf and Al-Ahsa?",
      answer: language === 'ar'
        ? "تطبيقات أودو لدينا للشركات الزراعية في الهفوف مصممة خصيصاً لمعالجة الجوانب الفريدة للزراعة في واحة الأحساء، خاصة زراعة التمور. ندمج وحدات متخصصة لتخطيط المحاصيل تتماشى مع مواسم النمو المحلية والممارسات الزراعية التقليدية. تتضمن أنظمتنا إدارة مخزون محسنة للمدخلات الزراعية والمنتجات المحصودة، مع ميزات محددة لتدريج التمور والتعبئة وإمكانية التتبع. ننفذ عمليات مراقبة الجودة المصممة لمتطلبات السوق المحلي والتصدير للمنتجات الزراعية. بالإضافة إلى ذلك، تدمج حلولنا الإدارة المالية مع العمليات الزراعية، مما يوفر رؤية واضحة لربحية المزرعة مع تتبع التكاليف الخاص بتقنيات الزراعة الواحية. كما ندمج ميزات الوصول المحمول التي تسمح لمديري المزارع بتحديث المعلومات من الحقل."
        : "Our Odoo implementations for agricultural businesses in Hafuf are specifically designed to address the unique aspects of farming in the Al-Ahsa oasis, particularly date cultivation. We incorporate specialized modules for crop planning that align with local growing seasons and traditional farming practices. Our systems include inventory management optimized for agricultural inputs and harvested products, with specific features for date grading, packing, and traceability. We implement quality control processes tailored to local and export market requirements for agricultural products. Additionally, our solutions integrate financial management with agricultural operations, providing clear visibility into farm profitability with cost tracking specific to oasis farming techniques. We also incorporate mobile access features that allow farm managers to update information from the field."
    },
    {
      question: language === 'ar'
        ? "هل يمكن تكوين أودو لدعم شركات الحرف التقليدية مع الحفاظ على الممارسات التراثية؟"
        : "Can Odoo be configured to support traditional craft businesses while preserving heritage practices?",
      answer: language === 'ar'
        ? "نعم، نتخصص في تكوين أودو لدعم شركات الحرف التقليدية في الهفوف مع احترام والحفاظ على الممارسات التراثية. يوازن نهجنا بين التحديث والتقاليد من خلال تطبيق أنظمة مخزون رقمية تتضمن توثيقاً مفصلاً للتقنيات والمواد التقليدية. نقوم بتكوين تتبع الإنتاج الذي يستوعب الجداول الزمنية للإنتاج الحرفي ومعايير الجودة دون فرض مقاييس ذات طابع صناعي. للشركات التي تنتج المنسوجات التقليدية والفخار وحرف النخيل في الأحساء، ننفذ قدرات التجارة الإلكترونية التي تحكي القصة الثقافية وراء المنتجات وتصل إلى الأسواق العالمية مع الحفاظ على طرق الإنتاج الأصيلة. تتضمن أنظمتنا أيضاً ميزات إدارة المعرفة لتوثيق والحفاظ على التقنيات التقليدية، مما يدعم نقل المهارات للأجيال الأصغر مع تعزيز كفاءة الأعمال."
        : "Yes, we specialize in configuring Odoo to support traditional craft businesses in Hafuf while respecting and preserving heritage practices. Our approach balances modernization with tradition by implementing digital inventory systems that include detailed documentation of traditional techniques and materials. We configure production tracking that accommodates artisanal production timelines and quality standards without imposing industrial-style metrics. For businesses producing traditional textiles, pottery, and palm crafts in Al-Ahsa, we implement e-commerce capabilities that tell the cultural story behind products and reach global markets while maintaining authentic production methods. Our systems also include knowledge management features to document and preserve traditional techniques, supporting the transfer of skills to younger generations while enhancing business efficiency."
    },
    {
      question: language === 'ar'
        ? "كيف تتعاملون مع المتطلبات الفريدة لشركات السياحة المرتبطة بمواقع التراث العالمي لليونسكو في الأحساء؟"
        : "How do you handle the unique requirements of tourism businesses associated with Al-Ahsa's UNESCO World Heritage sites?",
      answer: language === 'ar'
        ? "بالنسبة لشركات السياحة المرتبطة بمواقع التراث العالمي لليونسكو في الأحساء، ننفذ حلول أودو المتخصصة التي توازن بين إدارة تجربة الزوار واهتمامات الحفاظ على التراث. تتضمن أنظمتنا قدرات حجز وإدارة الجولات مع ضوابط السعة التي تساعد في منع الإفراط في السياحة في المواقع الثقافية الحساسة. نقوم بتكوين أدوات إدارة تدفق الزوار التي تساعد في تحسين التجربة مع تقليل التأثير على المواقع التراثية. بالنسبة لشركات الضيافة التي تخدم السياح الثقافيين، ننفذ أودو مع دعم متعدد اللغات وإدارة المعلومات الثقافية. تتضمن حلولنا أيضاً تقارير متخصصة تساعد الشركات في إثبات التزامها بإرشادات مواقع التراث العالمي لليونسكو وممارسات السياحة المستدامة. بالإضافة إلى ذلك، ننفذ واجهات محسنة للأجهزة المحمولة تسمح لمرشدي الجولات ومديري الموقع بالوصول وتحديث المعلومات أثناء إجراء الجولات."
        : "For tourism businesses connected to Al-Ahsa's UNESCO World Heritage sites, we implement specialized Odoo solutions that balance visitor experience management with heritage preservation concerns. Our systems include tour booking and management capabilities with capacity controls that help prevent over-tourism at sensitive cultural sites. We configure visitor flow management tools that help optimize the experience while minimizing impact on heritage locations. For hospitality businesses serving cultural tourists, we implement Odoo with multi-language support and cultural information management. Our solutions also include specialized reporting that helps businesses demonstrate their adherence to UNESCO heritage site guidelines and sustainable tourism practices. Additionally, we implement interfaces optimized for mobile devices that allow tour guides and site managers to access and update information while conducting tours."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون تدريباً باللغة العربية للموظفين في شركات الهفوف؟"
        : "Do you offer training in Arabic for staff in Hafuf businesses?",
      answer: language === 'ar'
        ? "نعم، نقدم برامج تدريبية شاملة باللغة العربية للشركات في الهفوف. جميع موادنا التدريبية وواجهات المستخدم متاحة باللغة العربية مع التطبيق الصحيح من اليمين إلى اليسار. يضم فريق التدريب لدينا متحدثين أصليين باللغة العربية مألوفين باللهجة المحلية والمصطلحات التجارية الشائعة في منطقة الأحساء. نقدم التدريب في الموقع في موقعك في الهفوف بالإضافة إلى الخيارات عن بُعد. برامجنا التدريبية مخصصة لمعالجة الاحتياجات المحددة لمجموعات المستخدمين المختلفة، من الإدارة التنفيذية إلى الموظفين التشغيليين. كما نقدم دعماً مستمراً باللغة العربية، بما في ذلك خدمات مكتب المساعدة والمتابعات المنتظمة. بالإضافة إلى ذلك، نطور وثائق عربية مخصصة خاصة بتطبيقك، مما يضمن أن فريقك لديه مواد مرجعية تعكس تكوين نظامك الدقيق وعمليات الأعمال."
        : "Yes, we provide comprehensive training programs in Arabic for businesses in Hafuf. All our training materials and user interfaces are available in Arabic with correct right-to-left implementation. Our training team includes native Arabic speakers familiar with the local dialect and business terminology common in the Al-Ahsa region. We offer on-site training at your location in Hafuf as well as remote options. Our training programs are customized to address the specific needs of different user groups, from executive management to operational staff. We also provide ongoing support in Arabic, including help desk services and regular check-ins. Additionally, we develop customized Arabic documentation specific to your implementation, ensuring your team has reference materials that reflect your exact system configuration and business processes."
    },
    {
      question: language === 'ar'
        ? "كيف يتكيف نهج استشارات أودو لديكم مع البيئة التجارية التقليدية في الهفوف؟"
        : "How does your Odoo consulting approach adapt to the more traditional business environment in Hafuf?",
      answer: language === 'ar'
        ? "نهج الاستشارة لدينا في الهفوف متكيف خصيصاً لاحترام البيئة التجارية التقليدية مع تقديم فوائد تخطيط موارد المؤسسات الحديثة. نبدأ بوقت مكثف مخصص لبناء العلاقات وفهم السياق الثقافي الفريد لكل عمل. مستشارونا يعطون الأولوية للاجتماعات وجهاً لوجه والاتصالات الشخصية على المناقشات التقنية البحتة. نكيف منهجيات التطبيق لدينا لتدمج إدارة التغيير التدريجية المناسبة للمنظمات التقليدية، غالباً ما ننفذ الأنظمة في مراحل أصغر مع فترات انتقال أطول. عند العمل مع الشركات العائلية، الشائعة في الأحساء، نأخذ وقتاً لفهم ديناميكيات العائلة ونضمن أن حلولنا تحترم هياكل صنع القرار المؤسسة. يركز نهجنا على نقل المعرفة وبناء القدرات لتطوير الخبرة المحلية، ونحن حريصون على تقديم حلول التكنولوجيا بطرق تكمل بدلاً من تعطيل الممارسات التجارية التقليدية القيمة."
        : "Our consulting approach in Hafuf is specifically adapted to respect the more traditional business environment while still delivering modern ERP benefits. We begin with extensive time dedicated to relationship building and understanding the unique cultural context of each business. Our consultants prioritize face-to-face meetings and personal connections over purely technical discussions. We adapt our implementation methodologies to incorporate more gradual change management appropriate for traditional organizations, often implementing systems in smaller phases with longer transition periods. When working with family businesses, which are common in Al-Ahsa, we take time to understand family dynamics and ensure our solutions respect established decision-making structures. Our approach emphasizes knowledge transfer and capability building to develop local expertise, and we're careful to present technology solutions in ways that complement rather than disrupt valued traditional business practices."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في الهفوف | تخطيط موارد المؤسسات لمنطقة الأحساء | أكيوريت"
          : "Odoo Consultation in Hafuf | Al-Ahsa Region ERP | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة للهفوف ومنطقة الأحساء. يقدم مستشارونا الخبراء حلول تخطيط موارد المؤسسات المخصصة للشركات الزراعية والصناعات التقليدية وقطاعات السياحة والتجزئة."
          : "Specialized Odoo consultation services for Hafuf and the Al-Ahsa region. Our expert consultants provide tailored ERP solutions for agricultural businesses, traditional industries, tourism, and retail sectors."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو الهفوف",
              "حلول تخطيط موارد المؤسسات الأحساء",
              "أنظمة الأعمال الزراعية",
              "برنامج إدارة مزارع التمور",
              "تخطيط موارد المؤسسات للحرف التقليدية",
              "أنظمة السياحة التراثية",
              "برمجيات الأعمال الهفوف",
              "حلول الأعمال في المنطقة الشرقية",
              "أودو الأحساء"
            ]
          : [
              "Odoo consultation Hafuf", 
              "Al-Ahsa ERP solutions", 
              "Agricultural business systems", 
              "Date farm management software", 
              "Traditional crafts ERP", 
              "Heritage tourism systems", 
              "Hafuf business software", 
              "Eastern Province business solutions",
              "Odoo Al-Ahsa"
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
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'text-center' : ''}`}>
              <h1 className={`text-4xl md:text-5xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "استشارات أودو في الهفوف"
                  : "Odoo Consultation in Hafuf"
                }
              </h1>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للهفوف ومنطقة الأحساء. يقدم مستشارونا الخبراء حلولًا مخصصة للشركات الزراعية والصناعات التقليدية وعمليات السياحة وشركات التجزئة."
                  : "Specialized Odoo ERP consultation services for Hafuf and the Al-Ahsa region. Our expert consultants provide tailored solutions for agricultural businesses, traditional industries, tourism operations, and retail companies."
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
                  ? "لماذا تختار استشارات أودو لدينا في الهفوف"
                  : "Why Choose Our Odoo Consultation in Hafuf"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نقدم خدمات استشارات أودو المتخصصة المصممة خصيصاً للبيئة الثقافية والتجارية الفريدة للهفوف ومنطقة الأحساء."
                  : "We deliver specialized Odoo consultation services tailored to the unique cultural and business environment of Hafuf and the Al-Ahsa region."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className="bg-primary/10 rounded-full p-2">
                      {benefit.icon}
                    </div>
                    <h3 className={`font-bold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>{benefit.title}</h3>
                  </div>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-right' : ''}`}>{benefit.description}</p>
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
                  ? "خدمات استشارات أودو لدينا في الهفوف"
                  : "Our Odoo Consultation Services in Hafuf"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات متخصصة مصممة للمشهد التجاري الفريد للهفوف ومنطقة الأحساء."
                  : "Specialized consultation services designed for the unique business landscape of Hafuf and the Al-Ahsa region."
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
                      <h3 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>{service.id}. {service.title}</h3>
                      <p className={`text-gray-700 mb-6 text-lg max-w-2xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>{service.description}</p>
                      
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
                  ? "الصناعات التي نخدمها في الهفوف"
                  : "Industries We Serve in Hafuf"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا مصممة خصيصاً للصناعات الرئيسية التي تحرك الاقتصاد الإقليمي للأحساء."
                  : "Our Odoo consultation services are tailored to the key industries that drive the Al-Ahsa regional economy."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {industries.map((industry, index) => (
                <div key={index} className={`bg-gray-50 rounded-lg p-8 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : ''}`}>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                    {industry.icon}
                  </div>
                  <h3 className={`font-bold text-xl text-[#000000] mb-3 ${language === 'ar' ? 'text-center' : ''}`}>{industry.name}</h3>
                  <p className={`text-gray-700 text-base ${language === 'ar' ? 'text-center' : ''}`}>{industry.description}</p>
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
                  ? "مع أكثر من عقد من الخبرة في تطبيق حلول أودو لتخطيط موارد المؤسسات في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة ومتوافقة مع زاتكا للشركات في جميع أنحاء المملكة."
                  : "With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 max-w-4xl mx-auto">
              {statistics.map((stat, index) => (
                <div key={index} className={`bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : ''}`}>
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-center' : ''}`}>{stat.label}</p>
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
                  ? "بالإضافة إلى الهفوف، نقدم خدمات استشارات أودو المتخصصة في جميع أنحاء المملكة العربية السعودية"
                  : "Beyond Hafuf, we provide expert Odoo consultation services across Saudi Arabia"
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {cities.map((city, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={city.href}>
                    {language === 'ar'
                      ? `خدمات أودو في ${city.name}`
                      : `Odoo Services in ${city.name}`
                    }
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
                  ? "الأسئلة الشائعة حول خدمات استشارات أودو لدينا في الهفوف"
                  : "Common questions about our Odoo consultation services in Hafuf"
                }
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className={`flex items-center justify-between gap-4 p-6 bg-white cursor-pointer ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 className={`font-semibold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>{faq.question}</h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 pt-2 bg-white">
                      <p className={`text-gray-600 text-lg ${language === 'ar' ? 'text-right' : ''}`}>{faq.answer}</p>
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
                ? "تطوير أعمالك في الهفوف مع أودو"
                : "Enhance Your Hafuf Business with Odoo"
              }
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "تواصل مع مستشارينا المتخصصين اليوم لمناقشة كيف يمكننا تحسين عملياتك بحلول أودو لتخطيط موارد المؤسسات المصممة خصيصاً للبيئة التجارية الفريدة للهفوف والأحساء."
                : "Contact our specialized consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions for the unique business environment of Hafuf and Al-Ahsa."
              }
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                {language === 'ar' ? "تواصل معنا" : "Contact Us"}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
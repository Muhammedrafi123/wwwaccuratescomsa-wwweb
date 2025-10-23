import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Eye, HardHat, AlertTriangle, Truck, Wind, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";
import { useEffect, useState } from "react";

import redZoneImg from "@assets/Ellipse 62_1749847686161-CDRZKT_W_1761249503444.png";
import workHeightImg from "@assets/Ellipse 64_1749847686162-Da4SlngC_1761249509837.png";
import ppeComplianceImg from "@assets/image_1749877432121-Dm1_HHMP_1761249515284.png";
import dangerZoneImg from "@assets/Ellipse 68_1749847686163-CffqQlXR_1761249520926.png";
import fleetManagementImg from "@assets/Ellipse 71_1749847686163-4tCs4NA3_1761249525154.png";
import confinedSpaceImg from "@assets/Ellipse 72_1749847686163-D1SLgR-0_1761249530264.png";
import heroHandImg from "@assets/hand_1749847730361-DR1eyoGB_1761251248030.png";
import mobileVideo from "@assets/desktop_1749847825128_1761252131545.mp4";
import demoVideo from "@assets/video1_1749847862969_1761252464441.mp4";
import beforeImage from "@assets/Jux_Before_1750672402451_1761252675871.png";
import afterImage from "@assets/Jux_After_1750672247327_1761252685770.png";

export default function SafetyAI() {
  const { language } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Mouse event handlers
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  // Touch event handlers
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchStart = () => setIsDragging(true);
  const handleTouchEnd = () => setIsDragging(false);

  useEffect(() => {
    let currentVideoIndex = 0;
    let videos: NodeListOf<HTMLVideoElement>;
    
    (window as any).openModal = () => {
      const modal = document.getElementById('videoModal');
      if (modal) {
        modal.style.display = 'block';
        videos = document.querySelectorAll('.demo-video');
        currentVideoIndex = 0;
        playVideo(currentVideoIndex);
      }
    };
    
    (window as any).closeModal = () => {
      const modal = document.getElementById('videoModal');
      if (modal) {
        modal.style.display = 'none';
        videos?.forEach(video => {
          video.pause();
          video.currentTime = 0;
        });
      }
    };
    
    const playVideo = (index: number) => {
      videos?.forEach((video, i) => {
        video.classList.add('hidden');
        video.pause();
        if (i === index) {
          video.classList.remove('hidden');
          video.play();
        }
      });
    };
    
    (window as any).nextVideo = () => {
      if (!videos || videos.length === 0) return;
      currentVideoIndex = (currentVideoIndex + 1) % videos.length;
      playVideo(currentVideoIndex);
    };
    
    (window as any).prevVideo = () => {
      if (!videos || videos.length === 0) return;
      currentVideoIndex = (currentVideoIndex - 1 + videos.length) % videos.length;
      playVideo(currentVideoIndex);
    };
  }, []);

  const features = [
    {
      icon: Shield,
      title: language === 'ar' ? "إدارة المنطقة الحمراء" : "Red Zone Management",
      description: language === 'ar' 
        ? "مراقبة والتحكم في الوصول إلى المناطق المحظورة باستخدام الكشف الذكي عن المناطق المدعوم بالذكاء الاصطناعي"
        : "Monitor and control access to restricted areas with AI-powered zone detection"
    },
    {
      icon: Eye,
      title: language === 'ar' ? "السلامة في العمل على الارتفاعات" : "Work at Height Safety",
      description: language === 'ar'
        ? "مراقبة العمال في الوقت الفعلي في المواقع المرتفعة مع كشف السقوط"
        : "Real-time monitoring of workers at elevated positions with fall detection"
    },
    {
      icon: HardHat,
      title: language === 'ar' ? "الامتثال لمعدات الحماية الشخصية" : "PPE Compliance",
      description: language === 'ar'
        ? "الكشف التلقائي عن الاستخدام الصحيح لمعدات الحماية الشخصية"
        : "Automated detection of proper personal protective equipment usage"
    },
    {
      icon: AlertTriangle,
      title: language === 'ar' ? "نقطة منطقة الخطر" : "Danger Zone Point",
      description: language === 'ar'
        ? "تحديد وتتبع المناطق عالية الخطورة مع أنظمة تنبيه ذكية"
        : "Identify and track high-risk areas with intelligent alert systems"
    },
    {
      icon: Truck,
      title: language === 'ar' ? "إدارة الأسطول" : "Fleet Management",
      description: language === 'ar'
        ? "تتبع ومراقبة امتثال السلامة للمركبات عبر عملياتك"
        : "Track and monitor vehicle safety compliance across your operations"
    },
    {
      icon: Wind,
      title: language === 'ar' ? "المساحات المحصورة" : "Confined Space",
      description: language === 'ar'
        ? "مراقبة دخول المساحات المحصورة وضمان بروتوكولات سلامة العمال"
        : "Monitor confined space entry and ensure worker safety protocols"
    }
  ];

  const solutions = [
    {
      title: language === 'ar' ? "إدارة المنطقة الحمراء" : "Red Zone Management",
      description: language === 'ar'
        ? "يستخدم نظام إدارة المنطقة الحمراء المدعوم بالذكاء الاصطناعي رؤية حاسوبية متقدمة لمراقبة المناطق المحظورة في الوقت الفعلي. يكتشف تلقائياً الوصول غير المصرح به، ينبه موظفي السلامة، ويحتفظ بسجلات شاملة لجميع أنشطة المنطقة. يتكامل النظام بسلاسة مع البنية التحتية الأمنية الحالية لديك لتوفير حماية على مدار الساعة."
        : "Our AI-powered Red Zone Management system uses advanced computer vision to monitor restricted areas in real-time. It automatically detects unauthorized access, alerts safety personnel, and maintains comprehensive logs of all zone activities. The system integrates seamlessly with your existing security infrastructure to provide 24/7 protection.",
      stats: language === 'ar' ? [
        "مراقبة المنطقة في الوقت الفعلي",
        "إشعارات تنبيه فورية",
        "سجلات أنشطة شاملة"
      ] : [
        "Real-time zone monitoring",
        "Instant alert notifications",
        "Comprehensive activity logs"
      ],
      bgColor: "bg-white",
      image: redZoneImg
    },
    {
      title: language === 'ar' ? "السلامة في العمل على الارتفاعات" : "Work at Height Safety",
      description: language === 'ar'
        ? "احمِ عمالك بنظام المراقبة الذكي للسلامة على الارتفاعات. باستخدام خوارزميات الذكاء الاصطناعي المتقدمة، نكتشف العمال الذين يعملون في مواقع مرتفعة، نراقب استخدام أحزمة الأمان، ونقدم تنبيهات فورية لمخاطر السقوط المحتملة. يساعد نظامنا في منع الحوادث قبل حدوثها."
        : "Protect your workers with our intelligent height safety monitoring system. Using advanced AI algorithms, we detect workers operating at elevated positions, monitor safety harness usage, and provide instant alerts for potential fall risks. Our system helps prevent accidents before they happen.",
      stats: language === 'ar' ? [
        "كشف مخاطر السقوط على مدار الساعة",
        "التحقق من أحزمة الأمان",
        "الإبلاغ التلقائي عن الحوادث"
      ] : [
        "24/7 fall risk detection",
        "Safety harness verification",
        "Automated incident reporting"
      ],
      bgColor: "bg-[#1ea18c]",
      image: workHeightImg
    },
    {
      title: language === 'ar' ? "الامتثال لمعدات الحماية الشخصية" : "PPE Compliance",
      description: language === 'ar'
        ? "تأكد من الامتثال بنسبة 100٪ لمعدات الحماية الشخصية في جميع أنحاء منشأتك مع نظام الكشف التلقائي لدينا. تحدد تقنية الذكاء الاصطناعي لدينا معدات السلامة المفقودة، وتراقب الاستخدام الصحيح، وتولد تقارير امتثال مفصلة. حافظ على سلامة قوتك العاملة واحتفظ بالمعايير التنظيمية بسهولة."
        : "Ensure 100% PPE compliance across your facility with our automated detection system. Our AI technology identifies missing safety equipment, monitors proper usage, and generates detailed compliance reports. Keep your workforce safe and maintain regulatory standards effortlessly.",
      stats: language === 'ar' ? [
        "الكشف التلقائي عن معدات الحماية الشخصية",
        "تقارير الامتثال",
        "تتبع المعدات المتعددة"
      ] : [
        "Automated PPE detection",
        "Compliance reporting",
        "Multi-equipment tracking"
      ],
      bgColor: "bg-white",
      image: ppeComplianceImg
    },
    {
      title: language === 'ar' ? "نقطة منطقة الخطر" : "Danger Zone Point",
      description: language === 'ar'
        ? "حدد وأدر المناطق عالية الخطورة من خلال مراقبة منطقة الخطر الذكية لدينا. يحلل نظامنا أنماط مكان العمل، يكتشف المخاطر المحتملة، ويوفر تنبيهات استباقية لمنع الحوادث. أنشئ بيئة عمل أكثر أماناً من خلال رؤى مستندة إلى البيانات."
        : "Identify and manage high-risk areas with our intelligent danger zone monitoring. Our system analyzes workplace patterns, detects potential hazards, and provides proactive alerts to prevent incidents. Create a safer work environment with data-driven insights.",
      stats: language === 'ar' ? [
        "تحليل أنماط المخاطر",
        "تنبيهات المخاطر الاستباقية",
        "رسم خرائط مناطق السلامة"
      ] : [
        "Hazard pattern analysis",
        "Proactive risk alerts",
        "Safety zone mapping"
      ],
      bgColor: "bg-[#1ea18c]",
      image: dangerZoneImg
    },
    {
      title: language === 'ar' ? "إدارة الأسطول" : "Fleet Management",
      description: language === 'ar'
        ? "قم بتحسين سلامة أسطولك من خلال المراقبة والإدارة الشاملة للمركبات. تتبع سلوك السائق، راقب أحوال المركبات، اضمن الامتثال لبروتوكولات السلامة، وقلل من الحوادث. يوفر نظامنا المدعوم بالذكاء الاصطناعي رؤى في الوقت الفعلي للحفاظ على تشغيل أسطولك بأمان وكفاءة."
        : "Optimize your fleet safety with comprehensive vehicle monitoring and management. Track driver behavior, monitor vehicle conditions, ensure compliance with safety protocols, and reduce accidents. Our AI-powered system provides real-time insights to keep your fleet operating safely and efficiently.",
      stats: language === 'ar' ? [
        "مراقبة سلوك السائق",
        "تتبع حالة المركبة",
        "تقارير الامتثال للسلامة"
      ] : [
        "Driver behavior monitoring",
        "Vehicle condition tracking",
        "Safety compliance reports"
      ],
      bgColor: "bg-white",
      image: fleetManagementImg
    },
    {
      title: language === 'ar' ? "المساحات المحصورة" : "Confined Space",
      description: language === 'ar'
        ? "احمِ العمال في المساحات المحصورة بنظام المراقبة المتقدم لدينا. تتبع أوقات الدخول/الخروج، راقب ظروف جودة الهواء، اضمن الاستخدام السليم لمعدات السلامة، ووفر تنبيهات الطوارئ. تساعد تقنية الذكاء الاصطناعي لدينا في منع حوادث المساحات المحصورة وتضمن الامتثال التنظيمي."
        : "Protect workers in confined spaces with our advanced monitoring system. Track entry/exit times, monitor air quality conditions, ensure proper safety equipment usage, and provide emergency alerts. Our AI technology helps prevent confined space incidents and ensures regulatory compliance.",
      stats: language === 'ar' ? [
        "مراقبة الدخول/الخروج",
        "تتبع جودة الهواء",
        "نظام التنبيه في حالات الطوارئ"
      ] : [
        "Entry/exit monitoring",
        "Air quality tracking",
        "Emergency alert system"
      ],
      bgColor: "bg-[#1ea18c]",
      image: confinedSpaceImg
    }
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'حلول السلامة بالذكاء الاصطناعي | سلامة مكان العمل الصناعي | خبراء Odoo والذكاء الاصطناعي' : 'AI Safety Solutions | Industrial Workplace Safety | Odoo & AI Experts'}</title>
        <meta name="description" content={language === 'ar' 
          ? 'حلول سلامة متقدمة مدعومة بالذكاء الاصطناعي لأماكن العمل الصناعية. إدارة المنطقة الحمراء، الامتثال لمعدات الحماية الشخصية، السلامة على الارتفاعات، وأكثر. تأكد من سلامة مكان العمل بتقنية الذكاء الاصطناعي المتطورة.'
          : 'Advanced AI-powered safety solutions for industrial workplaces. Red zone management, PPE compliance, work at height safety, and more. Ensure workplace safety with cutting-edge AI technology.'} />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Helmet>

      <div className="min-h-screen">
        {/* Video Hero Section */}
        <section id="hero" className="fade fade-right max-w-[1000px] mx-auto pt-20 relative flex items-center justify-start flex-col">
          <div className="hero-text-container flex flex-col items-center gap-6">
            <h1 className="headText mb-[2px] text-center text-black" style={{ fontFamily: '"Inter", sans-serif', fontSize: '61.04px', fontWeight: 'bold' }}>
              {language === 'ar' 
                ? 'تحويل سلامة مكان العمل بحلول الذكاء الاصطناعي'
                : 'Transforming Workplace Safety with AI Solutions'}
            </h1>
            <p className="hero-content-p text-center text-black text-base font-light tracking-wide max-w-[500px]" style={{ fontFamily: '"Inter", sans-serif', lineHeight: '25px' }}>
              {language === 'ar'
                ? 'تحويل سلامة مكان العمل بحلول الذكاء الاصطناعي. في Accurates AI، نعيد تعريف السلامة بأدوات ذكية تراقب وتكتشف وتعزز الامتثال في الوقت الفعلي.'
                : 'Transforming Workplace Safety with AI Solutions. At Accurates AI, we redefine safety with intelligent tools that monitor, detect, and enhance compliance in real time.'}
            </p>
            <div className="btn-hero flex gap-4 justify-center flex-wrap">
              <button 
                className="button-style1 h-[55px] px-10 flex flex-row items-center gap-3 text-sm rounded-[50px] font-normal tracking-wide cursor-pointer transition-all duration-300 bg-[#1ea18c] border-2 border-[#1ea18c] text-white hover:bg-[#178c77] hover:border-[#178c77]"
                onClick={() => window.location.href = '/ai-solutions/safety-ai'}
              >
                {language === 'ar' ? 'اعرف المزيد' : 'Know More'}
                <i className={`fa-solid fa-arrow-${language === 'ar' ? 'left' : 'right'}`}></i>
              </button>
              <button
                className="button-style2 h-[55px] px-10 flex flex-row items-center gap-3 text-sm rounded-[50px] font-normal tracking-wide cursor-pointer transition-all duration-300 bg-transparent border-2 border-[#1ea18c] text-[#1ea18c] hover:bg-[#1ea18c] hover:text-white ml-2.5"
                onClick={() => (window as any).openModal()}
              >
                {language === 'ar' ? 'شاهد العرض التوضيحي' : 'Watch Demo'}
              </button>
            </div>
          </div>
          <video
            id="hero-video-mobile"
            className="imageHeroSec -mt-40 w-full h-auto object-cover relative overflow-hidden -z-10"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={mobileVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {/* Modal Popup */}
          <div id="videoModal" className="modal-video-player hidden fixed z-[1000] left-0 top-0 w-full h-full bg-black/80">
            <div className="modal-content-video relative mx-auto my-[5%] w-4/5 max-w-[800px] bg-white rounded-xl p-8">
              <span className="close-modal absolute right-5 top-2.5 text-3xl font-bold cursor-pointer text-gray-800 hover:text-[#1ea18c]" onClick={() => (window as any).closeModal()}>&times;</span>
              <div className="slider-container relative w-full h-[400px]">
                <video controls className="demo-video w-full h-full object-cover rounded-lg" id="video1">
                  <source src={demoVideo} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {features.map((feature, index) => (
                <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-lg" data-testid={`card-feature-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2 text-black">{feature.title}</h3>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Solutions */}
        {solutions.map((solution, index) => (
          <section 
            key={index} 
            className={`py-16 ${solution.bgColor} ${solution.bgColor === 'bg-[#1ea18c]' ? 'text-white' : ''}`}
            data-testid={`section-solution-${index}`}
          >
            <div className="container mx-auto px-4">
              <div className={`grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${solution.bgColor === 'bg-[#1ea18c]' ? 'text-white' : 'text-black'}`}>{solution.title}</h2>
                  <p className={`text-lg mb-6 ${solution.bgColor === 'bg-[#1ea18c]' ? 'text-white/90' : 'text-gray-600'}`}>
                    {solution.description}
                  </p>
                  <div className="space-y-3">
                    {solution.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${solution.bgColor === 'bg-[#1ea18c]' ? 'text-white' : 'text-primary'}`} />
                        <span className={solution.bgColor === 'bg-[#1ea18c]' ? 'text-white' : 'text-gray-700'}>{stat}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`flex justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    <img 
                      src={solution.image} 
                      alt={solution.title}
                      className="w-full h-full object-cover rounded-full shadow-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* See AI Safety in Action Section with Before/After Slider */}
        <section style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '3rem 1rem',
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          backgroundColor: 'white'
        }}>
          {/* Before/After Slider */}
          <div 
            className="before-after-slider"
            style={{
              position: 'relative',
              marginBottom: '3rem',
              overflow: 'hidden',
              borderRadius: '20px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              width: '100%',
              maxWidth: '1200px'
            }}
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Before Image (Base Layer - Always Visible) */}
            <img
              src={beforeImage}
              alt="Before AI Monitoring"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                userSelect: 'none'
              }}
              draggable={false}
            />
            
            {/* After Image (Overlay - Revealed by Dragging) */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
            }}>
              <img 
                src={afterImage} 
                alt="After AI Monitoring" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  userSelect: 'none',
                  display: 'block'
                }}
                draggable={false}
              />
            </div>
            
            {/* Vertical Divider Line */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: `${sliderPosition}%`,
              width: '2px',
              height: '100%',
              backgroundColor: 'white',
              transform: 'translateX(-50%)',
              cursor: 'ew-resize',
              boxShadow: '0 0 6px rgba(0,0,0,0.3)',
              zIndex: 5
            }} />
            
            {/* Draggable Handle */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: `${sliderPosition}%`,
              transform: 'translate(-50%, -50%)',
              width: '40px',
              height: '40px',
              backgroundColor: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              border: '2px solid white',
              cursor: 'ew-resize',
              zIndex: 10
            }}>
              <div style={{
                width: '12px',
                height: '12px',
                backgroundColor: '#1ea18c',
                borderRadius: '50%'
              }} />
            </div>
            
            {/* Bottom Center Labels */}
            <div 
              className="slider-labels"
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: 'rgba(0,0,0,0.7)',
                padding: '10px 20px',
                borderRadius: '20px',
                backdropFilter: 'blur(8px)',
                whiteSpace: 'nowrap'
              }}
            >
              <span style={{
                color: 'white',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}>
                {language === 'ar' ? '&lt; قبل' : '< BEFORE'}
              </span>
              <div 
                className="label-circle"
                style={{
                  width: '30px',
                  height: '30px',
                  backgroundColor: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <div 
                  className="label-dot"
                  style={{
                    width: '8px',
                    height: '8px',
                    backgroundColor: '#1ea18c',
                    borderRadius: '50%'
                  }} 
                />
              </div>
              <span style={{
                color: 'white',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}>
                {language === 'ar' ? 'بعد الذكاء الاصطناعي &gt;' : 'AFTER AI >'}
              </span>
            </div>
          </div>
          
          {/* Section Heading and Description */}
          <div className="content" style={{ maxWidth: '600px', textAlign: 'center' }}>
            <h2 style={{ 
              fontSize: '2.5rem', 
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#1a202c'
            }}>
              {language === 'ar' ? 'شاهد سلامة الذكاء الاصطناعي في العمل' : 'See AI Safety in Action'}
            </h2>
            <p style={{
              fontSize: '1.2rem',
              lineHeight: '1.8',
              color: '#64748b',
              marginBottom: '1rem'
            }}>
              {language === 'ar'
                ? 'اختبر كيف تحول تقنية الذكاء الاصطناعي لدينا مراقبة السلامة في مكان العمل مع الكشف في الوقت الفعلي والإدارة الذكية للمناطق.'
                : 'Experience how our AI technology transforms workplace safety monitoring with real-time detection and intelligent zone management.'}
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
                {language === 'ar'
                  ? 'هل تبحث عن كفاءة تشغيلية أفضل مع تنفيذ أسرع؟'
                  : 'Looking for Better Operational Efficiency with Faster Implementation?'}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {language === 'ar'
                  ? 'يمكن نشر حلول السلامة بالذكاء الاصطناعي لدينا بسرعة والتكامل بسلاسة مع أنظمتك الحالية. ابدأ في تحسين سلامة مكان عملك اليوم.'
                  : 'Our AI safety solutions can be deployed quickly and integrate seamlessly with your existing systems. Start improving your workplace safety today.'}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="rounded-full" data-testid="button-contact-cta">
                    {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                    <ArrowRight className={`${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} h-5 w-5`} />
                  </Button>
                </Link>
                <Link href="/ai-solutions">
                  <Button size="lg" variant="outline" className="rounded-full" data-testid="button-explore">
                    {language === 'ar' ? 'استكشف جميع حلول الذكاء الاصطناعي' : 'Explore All AI Solutions'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Eye, HardHat, AlertTriangle, Truck, Wind, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

import redZoneImg from "@assets/Ellipse 62_1749847686161-CDRZKT_W_1761249503444.png";
import workHeightImg from "@assets/Ellipse 64_1749847686162-Da4SlngC_1761249509837.png";
import ppeComplianceImg from "@assets/image_1749877432121-Dm1_HHMP_1761249515284.png";
import dangerZoneImg from "@assets/Ellipse 68_1749847686163-CffqQlXR_1761249520926.png";
import fleetManagementImg from "@assets/Ellipse 71_1749847686163-4tCs4NA3_1761249525154.png";
import confinedSpaceImg from "@assets/Ellipse 72_1749847686163-D1SLgR-0_1761249530264.png";
import safetyDemoVideo from "@assets/desktop_1749847825128_1761250381358.mp4";

export default function SafetyAI() {
  const { language } = useLanguage();

  const features = [
    {
      icon: Shield,
      title: "Red Zone Management",
      description: "Monitor and control access to restricted areas with AI-powered zone detection"
    },
    {
      icon: Eye,
      title: "Work at Height Safety",
      description: "Real-time monitoring of workers at elevated positions with fall detection"
    },
    {
      icon: HardHat,
      title: "PPE Compliance",
      description: "Automated detection of proper personal protective equipment usage"
    },
    {
      icon: AlertTriangle,
      title: "Danger Zone Point",
      description: "Identify and track high-risk areas with intelligent alert systems"
    },
    {
      icon: Truck,
      title: "Fleet Management",
      description: "Track and monitor vehicle safety compliance across your operations"
    },
    {
      icon: Wind,
      title: "Confined Space",
      description: "Monitor confined space entry and ensure worker safety protocols"
    }
  ];

  const solutions = [
    {
      title: "Red Zone Management",
      description: "Our AI-powered Red Zone Management system uses advanced computer vision to monitor restricted areas in real-time. It automatically detects unauthorized access, alerts safety personnel, and maintains comprehensive logs of all zone activities. The system integrates seamlessly with your existing security infrastructure to provide 24/7 protection.",
      stats: [
        "Real-time zone monitoring",
        "Instant alert notifications",
        "Comprehensive activity logs"
      ],
      bgColor: "bg-white",
      image: redZoneImg
    },
    {
      title: "Work at Height Safety",
      description: "Protect your workers with our intelligent height safety monitoring system. Using advanced AI algorithms, we detect workers operating at elevated positions, monitor safety harness usage, and provide instant alerts for potential fall risks. Our system helps prevent accidents before they happen.",
      stats: [
        "24/7 fall risk detection",
        "Safety harness verification",
        "Automated incident reporting"
      ],
      bgColor: "bg-[#1ea18c]",
      image: workHeightImg
    },
    {
      title: "PPE Compliance",
      description: "Ensure 100% PPE compliance across your facility with our automated detection system. Our AI technology identifies missing safety equipment, monitors proper usage, and generates detailed compliance reports. Keep your workforce safe and maintain regulatory standards effortlessly.",
      stats: [
        "Automated PPE detection",
        "Compliance reporting",
        "Multi-equipment tracking"
      ],
      bgColor: "bg-white",
      image: ppeComplianceImg
    },
    {
      title: "Danger Zone Point",
      description: "Identify and manage high-risk areas with our intelligent danger zone monitoring. Our system analyzes workplace patterns, detects potential hazards, and provides proactive alerts to prevent incidents. Create a safer work environment with data-driven insights.",
      stats: [
        "Hazard pattern analysis",
        "Proactive risk alerts",
        "Safety zone mapping"
      ],
      bgColor: "bg-[#1ea18c]",
      image: dangerZoneImg
    },
    {
      title: "Fleet Management",
      description: "Optimize your fleet safety with comprehensive vehicle monitoring and management. Track driver behavior, monitor vehicle conditions, ensure compliance with safety protocols, and reduce accidents. Our AI-powered system provides real-time insights to keep your fleet operating safely and efficiently.",
      stats: [
        "Driver behavior monitoring",
        "Vehicle condition tracking",
        "Safety compliance reports"
      ],
      bgColor: "bg-white",
      image: fleetManagementImg
    },
    {
      title: "Confined Space",
      description: "Protect workers in confined spaces with our advanced monitoring system. Track entry/exit times, monitor air quality conditions, ensure proper safety equipment usage, and provide emergency alerts. Our AI technology helps prevent confined space incidents and ensures regulatory compliance.",
      stats: [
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
        <title>AI Safety Solutions | Industrial Workplace Safety | Odoo & AI Experts</title>
        <meta name="description" content="Advanced AI-powered safety solutions for industrial workplaces. Red zone management, PPE compliance, work at height safety, and more. Ensure workplace safety with cutting-edge AI technology." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Providing the Best Industrial Safety Culture
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Transform your workplace safety with AI-powered monitoring and compliance systems. 
                  Our intelligent solutions help you prevent accidents, ensure regulatory compliance, 
                  and create a culture of safety across your organization.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="rounded-full" data-testid="button-contact-hero">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
              <div className="flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full"></div>
                  <div className="absolute inset-4 bg-white rounded-full shadow-xl flex items-center justify-center">
                    <Shield className="w-32 h-32 text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-auto"
                  data-testid="video-safety-demo"
                >
                  <source src={safetyDemoVideo} type="video/mp4" />
                  Your browser does not support the video tag.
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
                        <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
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
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">{solution.title}</h2>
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

        {/* See AI Safety in Action */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">See AI Safety in Action</h2>
                <p className="text-lg text-gray-600">
                  Experience how our AI-powered safety solutions work in real-world industrial environments
                </p>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/10 to-primary/5 aspect-video flex items-center justify-center">
                <div className="text-center p-12">
                  <Shield className="w-24 h-24 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Interactive Demo Available</h3>
                  <p className="text-gray-600 mb-6">Contact us to schedule a live demonstration of our safety solutions</p>
                  <Link href="/contact">
                    <Button size="lg" className="rounded-full" data-testid="button-demo">
                      Request Demo
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Looking for Better Operational Efficiency with Faster Implementation?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our AI safety solutions can be deployed quickly and integrate seamlessly with your existing systems. 
                Start improving your workplace safety today.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="rounded-full" data-testid="button-contact-cta">
                    Contact Us
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/ai-solutions">
                  <Button size="lg" variant="outline" className="rounded-full" data-testid="button-explore">
                    Explore All AI Solutions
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

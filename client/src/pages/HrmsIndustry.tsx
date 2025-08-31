import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { ExternalLink, Users, Clock, BarChart3, UserCheck } from "lucide-react";
import { Link } from "wouter";
import attendanceApprovalImg from "@assets/Odoo Attendances – Approval History View_1756668327192.png";
import kioskModeImg from "@assets/Odoo Attendances – Kiosk Mode Interface_1756668327192.png";
import monthlyOverviewImg from "@assets/Odoo Attendances – Monthly Overview by Employee_1756668327193.png";
import overtimeApprovalImg from "@assets/Odoo Attendances – Overtime Approval Management_1756668327193.png";
import applicantTrendImg from "@assets/Odoo Recruitment – Applicant Trend Line Chart_1756668327194.png";
import applicationsByStageImg from "@assets/Odoo Recruitment – Applications by Stage_1756668327194.png";
import employmentTypesImg from "@assets/Odoo Recruitment – Employment Types List View_1756668327195.png";

export default function HrmsIndustry() {
  const hreflangLinks = useHreflang();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Screenshot sections data
  const sections = [
    {
      id: 'attendance-approval',
      title: 'Attendance Approval',
      image: attendanceApprovalImg,
      description: 'Review and approve employee attendance records with detailed overtime tracking.'
    },
    {
      id: 'kiosk-mode',
      title: 'Kiosk Mode Interface',
      image: kioskModeImg,
      description: 'Simple badge scanning interface for employees to clock in and out easily.'
    },
    {
      id: 'monthly-overview',
      title: 'Monthly Overview',
      image: monthlyOverviewImg,
      description: 'Calendar view of employee attendance patterns and working time analysis.'
    },
    {
      id: 'overtime-approval',
      title: 'Overtime Management',
      image: overtimeApprovalImg,
      description: 'Streamlined overtime approval process with automated calculations.'
    },
    {
      id: 'applicant-trends',
      title: 'Recruitment Analytics',
      image: applicantTrendImg,
      description: 'Track hiring trends and recruitment performance over time.'
    },
    {
      id: 'applications-by-stage',
      title: 'Application Pipeline',
      image: applicationsByStageImg,
      description: 'Manage candidates through each stage of the recruitment process.'
    },
    {
      id: 'employment-types',
      title: 'Employment Configuration',
      image: employmentTypesImg,
      description: 'Configure employment types and contract templates for hiring.'
    }
  ];

  const faqData = [
    {
      question: 'Does this handle Saudi labor law?',
      answer: 'Yes—built-in support for Saudi working hours, overtime rules, and labor regulations.'
    },
    {
      question: 'Can we track remote employees?',
      answer: 'Mobile check-in/out with GPS tracking and flexible work arrangements support.'
    },
    {
      question: 'How fast is recruitment setup?',
      answer: 'Import job templates, set approval flows, and start hiring within days.'
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Account for sticky nav
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const openLightbox = (imageSrc: string) => {
    setLightboxImage(imageSrc);
    setShowLightbox(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setShowLightbox(false);
    setLightboxImage('');
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <SEO
        title="Odoo HRMS for Saudi Arabia | Screenshot Tour | Accurate Management System"
        description="Explore Odoo HRMS with real screens—Attendance, Recruitment, Overtime Management, and Analytics—built and supported in KSA."
        keywords={[
          "Odoo HRMS Saudi Arabia",
          "HR Screenshots",
          "Attendance Management KSA", 
          "Recruitment Software",
          "Human Resources Management"
        ]}
        ogType="website"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight">
                Odoo HRMS
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto">
                Hire, track, and manage—streamlined HR workflows with the exact screens you'll use.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Attendance
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Recruitment
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Overtime
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Analytics
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Mobile Kiosk
                </Badge>
              </div>
              
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="rounded-full px-8 shadow-lg"
                >
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Request a demo
                </Button>
              </Link>
            </div>
            
          </div>
        </section>

        {/* Module Features */}
        <section id="features" className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-8 text-gray-900">
                Odoo HRMS Module
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Employee Management</h3>
                  <p className="text-sm text-gray-600">Complete employee profiles and organizational structure</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Time Tracking</h3>
                  <p className="text-sm text-gray-600">Attendance, overtime, and work schedule management</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UserCheck className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Recruitment</h3>
                  <p className="text-sm text-gray-600">End-to-end hiring process from job posting to onboarding</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">HR Analytics</h3>
                  <p className="text-sm text-gray-600">Workforce insights and performance reporting</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                HR Management Benefits
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Reduce Admin Time</h4>
                  <p className="text-gray-600">Automated attendance tracking cuts HR admin by 50%</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Faster Hiring</h4>
                  <p className="text-gray-600">Streamlined recruitment process from weeks to days</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Compliance Ready</h4>
                  <p className="text-gray-600">Built-in Saudi labor law compliance and reporting</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Employee Self-Service</h4>
                  <p className="text-gray-600">Employees handle requests and updates independently</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Key Features
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Digital Attendance</h4>
                  <p className="text-gray-600">Badge scanning, mobile check-in, and kiosk interfaces</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Recruitment Pipeline</h4>
                  <p className="text-gray-600">Track applications from posting to hiring decision</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Overtime Management</h4>
                  <p className="text-gray-600">Automatic overtime calculation and approval workflows</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Performance Tracking</h4>
                  <p className="text-gray-600">Employee evaluations and goal management system</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Screenshots */}
        <section id="screenshots" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">See Odoo HRMS in Action</h2>
                <p className="text-lg text-gray-700">Click any screen to view full size and explore the interface your HR team will use daily.</p>
              </div>
            </div>
          </div>
        <div className="py-8">
          {sections.map((section, index) => (
            <section 
              key={section.id} 
              id={section.id} 
              className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
            >
              <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                  {/* Screenshot First */}
                  <div className="mb-8">
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                      <div className="p-1 bg-gray-100">
                        <div className="flex space-x-1.5 p-2">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                          <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                      </div>
                      <div className="p-4">
                        <img
                          src={section.image}
                          alt={section.title}
                          className="w-full rounded-md cursor-pointer hover:opacity-95 transition-opacity"
                          loading="lazy"
                          onClick={() => openLightbox(section.image)}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Title and One Line Description */}
                  <div className="text-center">
                    <h2 className="text-3xl font-black mb-4 text-gray-900">
                      {section.title}
                    </h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                      {section.description}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
        </section>

        {/* Use Cases */}
        <section id="use-cases" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Real Use Cases
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Construction Companies</h3>
                  <p className="text-gray-600 mb-4">Track field workers across multiple sites with mobile attendance and project-based time tracking.</p>
                  <Badge variant="secondary">Multi-Site Tracking</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Healthcare Facilities</h3>
                  <p className="text-gray-600 mb-4">Manage shift schedules, overtime approvals, and staff certification tracking for medical personnel.</p>
                  <Badge variant="secondary">Shift Management</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Retail Chains</h3>
                  <p className="text-gray-600 mb-4">Coordinate staff across multiple stores with centralized scheduling and performance management.</p>
                  <Badge variant="secondary">Multi-Location HR</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Manufacturing Plants</h3>
                  <p className="text-gray-600 mb-4">Manage factory workers with kiosk attendance, safety training tracking, and production bonuses.</p>
                  <Badge variant="secondary">Industrial HR</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Tech Companies</h3>
                  <p className="text-gray-600 mb-4">Streamline technical hiring with skills assessment, remote work policies, and performance reviews.</p>
                  <Badge variant="secondary">Tech Hiring</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Service Businesses</h3>
                  <p className="text-gray-600 mb-4">Manage consultants and field service teams with flexible schedules and client-based time allocation.</p>
                  <Badge variant="secondary">Service Management</Badge>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">FAQ</h2>
              
              <Accordion type="single" collapsible>
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="book-demo" className="py-12 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-black mb-8">
                Ready to see your HR data on these screens?
              </h2>
              
              <div className="flex justify-center">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
                    Request a demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-7xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white text-xl hover:text-gray-300 z-10"
            >
              ✕ Close
            </button>
            <img
              src={lightboxImage}
              alt="Screenshot"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Click outside to close lightbox */}
      {showLightbox && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeLightbox}
        />
      )}
    </>
  );
}
import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Link 
} from "wouter";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Share2, 
  Mail, 
  Linkedin, 
  Twitter,
  ChevronRight,
  User,
  Copy,
  X,
  ArrowRight,
  Check
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import PatternBackground from "@/assets/svg/PatternBackground";
import AccuratesBlogBanner from "@/assets/svg/AccuratesBlogBanner";

export default function OdooImplementationServicesBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Odoo ERP Implementation Services in Saudi Arabia: Streamlining Your Business";
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const shareViaEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(blogTitle)}&body=${encodeURIComponent(`Check out this article: ${currentUrl}`)}`;
  };
  
  const shareViaTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(blogTitle)}`, '_blank');
  };
  
  const shareViaLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };
  
  const shareViaWhatsApp = () => {
    window.open(`https://wa.me/966536263303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "خدمات تطبيق نظام أودو لتخطيط موارد المؤسسات في المملكة العربية السعودية: تبسيط أعمالك"
          : "Odoo ERP Implementation Services in Saudi Arabia: Streamlining Your Business"
        }
        description={language === 'ar'
          ? "اكتشف كيف يمكن لخدمات تطبيق نظام أودو لتخطيط موارد المؤسسات تبسيط عمليات أعمالك في المملكة العربية السعودية مع حلول مخصصة لمتطلبات الأعمال المحلية."
          : "Discover how Odoo ERP implementation services can streamline your business operations in Saudi Arabia with tailored solutions for local business requirements."
        }
        keywords={language === 'ar'
          ? [
              "أودو تخطيط موارد المؤسسات السعودية",
              "خدمات تطبيق أودو",
              "تخطيط موارد المؤسسات للشركات السعودية",
              "تبسيط الأعمال أودو",
              "حلول تخطيط موارد المؤسسات في السعودية",
              "شريك أودو الفضي المملكة العربية السعودية",
              "برنامج إدارة الأعمال",
              "أتمتة الأعمال السعودية",
              "فوائد تطبيق أودو"
            ]
          : [
              "Odoo ERP Saudi Arabia", 
              "Odoo implementation services", 
              "ERP for Saudi businesses", 
              "Streamlining business Odoo", 
              "Saudi Arabia ERP solutions", 
              "Odoo Silver Partner KSA", 
              "Business management software", 
              "Saudi business automation", 
              "Odoo implementation benefits"
            ]
        }
        ogType="article"
      />
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <AccuratesBlogBanner 
              className="w-full" 
              title="Odoo ERP Implementation Services in Saudi Arabia"
              subtitle="Streamlining your business with expert implementation"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
            <div className="max-w-6xl mx-auto">
              <Link href="/blog">
                <Button variant="secondary" className="mb-4 rounded-full" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  Odoo Implementation
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>January 20, 2024</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>5 min read</span>
                </div>
                <div className="flex items-center ml-auto">
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm">
                        <Share2 className="h-4 w-4 mr-2" /> Share
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-semibold text-sm">Share this article</h4>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2 p-2">
                          <Button onClick={shareViaTwitter} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white">
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaLinkedIn} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white">
                            <Linkedin className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaEmail} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-gray-700 hover:bg-gray-700/90 text-white">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaWhatsApp} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Button>
                        </div>
                        <div className="flex items-center rounded-md border p-2">
                          <input
                            className="w-full flex-1 bg-transparent text-sm outline-none"
                            type="text"
                            value={currentUrl}
                            readOnly
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6">
                            {copied ? <span className="text-xs text-green-600">Copied!</span> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-black text-[#000000] mb-4">
                Odoo ERP Implementation Services in Saudi Arabia: Streamlining Your Business
              </h1>
              
              <p className="text-xl text-gray-700 mb-6">
                Discover how Odoo ERP implementation services can streamline your business operations in Saudi Arabia with tailored solutions for local business requirements.
              </p>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">Mohammed Roshan</h3>
                  <p className="text-gray-600 text-sm mb-1">Odoo Functional Consultant | Accurate Management Systems</p>
                  <div className="flex items-center gap-3">
                    <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M14.5 14.05C14.17 14.15 13.79 14.22 13.36 14.27C12.93 14.32 12.5 14.34 12.06 14.34C11.3827 14.332 10.7092 14.2496 10.06 14.09C9.40243 13.9561 8.75759 13.7576 8.14001 13.5C7.59252 13.2677 7.0765 12.9621 6.60001 12.59C5.81124 11.9574 5.14845 11.1645 4.65001 10.26C4.36055 9.7868 4.16166 9.26251 4.06001 8.71C3.97304 8.21985 3.97304 7.72015 4.06001 7.23C4.1437 6.76081 4.31907 6.31145 4.57553 5.90625C4.83198 5.50105 5.16564 5.14883 5.56001 4.87C5.77404 4.7313 6.01253 4.63317 6.26001 4.58C6.36127 4.56226 6.46512 4.56561 6.56444 4.58986C6.66376 4.61411 6.75611 4.65865 6.83569 4.72021C6.91527 4.78177 6.98026 4.85877 7.02656 4.94593C7.07287 5.0331 7.09946 5.12844 7.10439 5.22686C7.10933 5.32527 7.09252 5.42339 7.05501 5.51412C7.0175 5.60486 6.96021 5.68624 6.88657 5.75331C6.81293 5.82038 6.72474 5.87162 6.62739 5.90405C6.53004 5.93648 6.42546 5.94935 6.32001 5.94C6.00001 5.94 5.85001 6.05 5.85001 6.3C5.85001 6.55 6.00001 7.14 7.33001 8.9C8.66001 10.66 9.89001 11.16 10.23 11.16C10.57 11.16 10.65 10.98 10.66 10.61C10.6681 10.4427 10.6214 10.2784 10.53 10.14C10.4344 10.0045 10.3171 9.88519 10.18 9.79C10.0222 9.68583 9.84557 9.61823 9.66001 9.59C9.54079 9.57475 9.42871 9.52711 9.33755 9.45369C9.24639 9.38027 9.18037 9.28415 9.14802 9.17682C9.11566 9.06949 9.11837 8.9555 9.15576 8.84968C9.19315 8.74387 9.26351 8.65054 9.35791 8.58077C9.4523 8.51099 9.5661 8.46786 9.68655 8.45659C9.80699 8.44533 9.92806 8.46642 10.0369 8.51745C10.1458 8.56847 10.2381 8.6477 10.304 8.74728C10.3699 8.84685 10.4068 8.96245 10.41 9.08C10.41 9.61 10.78 10.06 11.31 10.06C11.84 10.06 12.59 9.7 13.15 9.19C13.71 8.68 13.87 8.15 13.67 7.95C13.47 7.75 13.26 7.91 13.1 8.02C12.94 8.13 12.83 8.21 12.76 8.16C12.6876 8.11321 12.6319 8.04981 12.5992 7.9759C12.5664 7.90198 12.5579 7.82076 12.5746 7.74192C12.5913 7.66308 12.6327 7.5901 12.6933 7.5305C12.7539 7.4709 12.8307 7.42727 12.91 7.4C13.37 7.4 13.97 7.52 14.25 7.93C14.53 8.34 14.57 9.23 14.25 10.03C13.93 10.83 13.06 11.7 12.06 12.07C11.06 12.44 10.26 12.07 9.95001 11.67C9.64001 11.27 9.55001 10.08 9.89001 8.95V8.94C9.89001 8.83 9.77001 8.77 9.66001 8.83C9.55001 8.89 7.99001 9.92 7.95001 12.08C7.93202 12.6172 8.0359 13.1518 8.25665 13.6408C8.47739 14.1298 8.80896 14.5599 9.22541 14.9002C9.64186 15.2404 10.1323 15.483 10.6606 15.6102C11.189 15.7374 11.7414 15.7462 12.2733 15.6358C12.8052 15.5254 13.3024 15.2986 13.729 14.9721C14.1556 14.6455 14.5002 14.2271 14.7356 13.7466C14.971 13.2661 15.1013 12.7366 15.1165 12.1978C15.1317 11.6591 15.0313 11.1236 14.82 10.63C14.5 10.63 14.25 10.27 14.25 9.83C14.25 9.39 14.64 9.02 15.12 9.02C15.6 9.02 15.75 9.44 15.82 9.84C15.89 10.24 16.27 11.6 14.5 14.05Z" fill="currentColor"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-start mb-4">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className="mr-1 font-black">Certified</span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className="ml-1 font-black">Silver Partner</span>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="font-black text-lg mb-4">Table of Contents</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#why-odoo" className="hover:text-primary transition-colors">Why Choose Odoo ERP?</a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#benefits" className="hover:text-primary transition-colors">Benefits of Odoo ERP Implementation</a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#features" className="hover:text-primary transition-colors">Features of Odoo ERP System</a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#industries" className="hover:text-primary transition-colors">Industries Leveraging Odoo ERP in Saudi Arabia</a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#faq" className="hover:text-primary transition-colors">Frequently Asked Questions</a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Blog Content */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg prose-teal max-w-none">
                <p>
                  Odoo ERP implementation in Saudi Arabia offers businesses a comprehensive and integrated solution for managing various operations. As more companies seek digital transformation to enhance productivity and growth, implementing Odoo ERP has become a strategic decision for organizations across the Kingdom. 
                </p>
                
                <p>
                  As a certified Odoo Silver Partner, Accurate Management Systems provides customized implementation services that align with the specific needs and requirements of Saudi businesses, ensuring seamless transition and maximum return on investment.
                </p>
                
                <h2 id="why-odoo" className="scroll-mt-20 font-black text-[#000000] mt-8">Why Choose Odoo ERP?</h2>
                <p>
                  Odoo stands out as a preferred ERP solution for Saudi businesses due to its flexibility, scalability, and comprehensive feature set. Unlike traditional ERP systems that often require complex setups and maintenance, Odoo offers a more accessible and adaptable approach to business management.
                </p>
                <p>
                  With its modular architecture, businesses can start with the core functionalities they need and gradually expand as their requirements evolve. This approach not only reduces initial implementation costs but also allows for a phased adoption that minimizes disruption to ongoing operations.
                </p>
                <p>
                  Additionally, Odoo's user-friendly interface and intuitive design make it easier for employees to adapt to the new system, reducing the learning curve and accelerating the realization of benefits from the implementation.
                </p>
                
                <h2 id="benefits" className="scroll-mt-20 font-black text-[#000000] mt-8">Benefits of Odoo ERP Implementation</h2>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Increased Efficiency:</strong> Automate routine tasks, streamline workflows, and eliminate duplicate data entry to enhance overall operational efficiency.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Centralized Data Management:</strong> Maintain a single source of truth for all business data, ensuring consistency and accuracy across departments.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Enhanced Decision-Making:</strong> Access real-time analytics and comprehensive reports to make informed business decisions based on accurate data.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Cost Reduction:</strong> Minimize operational costs through better resource management, reduced manual interventions, and optimized processes.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Improved Customer Experience:</strong> Provide better customer service through integrated CRM capabilities, faster response times, and personalized interactions.
                    </div>
                  </li>
                </ul>
                
                {/* Benefits of Odoo Implementation image */}
                <div className="my-8 bg-gray-100 p-4 rounded-md text-center">
                  <img 
                    src="/benefits-of-odoo-erp-implementation.png" 
                    alt="Benefits of Odoo ERP Implementation" 
                    className="mx-auto max-w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2">Benefits of Odoo ERP Implementation</p>
                </div>
                
                <h2 id="features" className="scroll-mt-20 font-black text-[#000000] mt-8">Features of Odoo ERP System</h2>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Accounting and Finance:</strong> Manage your books with ease using Odoo's robust accounting module, which includes features for invoicing, payment processing, financial reporting, and tax management.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Inventory Management:</strong> Gain complete visibility and control over your inventory with real-time tracking, automated replenishment, barcode scanning, and warehouse management capabilities.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Customer Relationship Management (CRM):</strong> Enhance your sales process with lead management, opportunity tracking, customer communication history, and sales analytics.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Human Resources:</strong> Streamline HR processes including recruitment, employee records, attendance tracking, leave management, and payroll with built-in compliance for Saudi labor regulations.
                    </div>
                  </li>
                </ul>
                
                {/* Features of Odoo ERP System image */}
                <div className="my-8 bg-gray-100 p-4 rounded-md text-center">
                  <img 
                    src="/features-of-odoo-erp-system.png" 
                    alt="Features of Odoo ERP System" 
                    className="mx-auto max-w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2">Key Features of Odoo ERP System</p>
                </div>
                
                <h2 id="industries" className="scroll-mt-20 font-black text-[#000000] mt-8">Industries Leveraging Odoo ERP in Saudi Arabia</h2>
                <p>
                  Odoo ERP's versatility makes it an ideal solution for various industries operating in Saudi Arabia. Here are some sectors that particularly benefit from Odoo implementation:
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Retail and E-commerce:</strong> Integrate physical and online stores, manage inventory across multiple locations, process orders efficiently, and enhance customer experiences.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Manufacturing:</strong> Streamline production planning, optimize resource allocation, manage quality control, and reduce production costs with Odoo's manufacturing module.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Construction and Real Estate:</strong> Manage projects, track expenses, monitor progress, handle maintenance requests, and streamline property management operations.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Professional Services:</strong> Track billable hours, manage resources, monitor project profitability, and enhance client communication for consulting, legal, and other service-based businesses.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Healthcare:</strong> Manage patient records, appointment scheduling, inventory of medical supplies, billing, and insurance claims processing.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Education:</strong> Streamline student admissions, course management, fee collection, attendance tracking, and academic performance monitoring.
                    </div>
                  </li>
                </ul>
                
                <h2 id="faq" className="scroll-mt-20 font-black text-[#000000] mt-8">Frequently Asked Questions</h2>
                
                <div className="bg-gray-50 rounded-lg p-6 my-6">
                  <h3 className="font-bold text-[#000000] mb-2">How long does Odoo ERP implementation take?</h3>
                  <p className="mb-0">
                    The implementation timeline varies depending on the complexity of your business requirements, the number of modules being implemented, and the level of customization needed. Typically, a basic implementation can take 2-3 months, while more complex projects may take 4-6 months or longer.
                  </p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 my-6">
                  <h3 className="font-bold text-[#000000] mb-2">Is Odoo suitable for small businesses in Saudi Arabia?</h3>
                  <p className="mb-0">
                    Yes, Odoo is highly suitable for small businesses in Saudi Arabia due to its modular approach, which allows you to implement only the functionalities you need. The system can grow with your business, making it a scalable solution for companies of all sizes.
                  </p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 my-6">
                  <h3 className="font-bold text-[#000000] mb-2">Does Odoo support Arabic language and Saudi regulations?</h3>
                  <p className="mb-0">
                    Yes, Odoo fully supports Arabic language including right-to-left (RTL) interface. It can also be configured to comply with Saudi regulations such as ZATCA (Zakat, Tax and Customs Authority) requirements, e-invoicing, and local labor laws.
                  </p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 my-6">
                  <h3 className="font-bold text-[#000000] mb-2">What support is available after implementation?</h3>
                  <p className="mb-0">
                    As a certified Odoo Silver Partner, Accurate Management Systems provides comprehensive post-implementation support, including user training, technical assistance, system maintenance, updates, and ongoing optimization to ensure your Odoo ERP system continues to meet your evolving business needs.
                  </p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg mt-10">
                  <h3 className="font-black text-lg text-[#000000] mb-4">Ready to Implement Odoo ERP for Your Business?</h3>
                  <p className="mb-4">
                    Transform your business operations with our expert Odoo ERP implementation services. Contact us today for a free consultation to discuss your specific requirements.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/contact">
                      <Button className="rounded-full">
                        Contact Us
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full">
                        Learn About Our Odoo Services
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Related Articles */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="font-black text-2xl text-[#000000] mb-6">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/odoo-implementation-guide" className="hover:text-primary">
                          Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">May 15, 2023</span>
                        <Link href="/blog/odoo-implementation-guide" className="text-primary text-sm font-semibold flex items-center hover:underline">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/zatca-compliance-odoo" className="hover:text-primary">
                          ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        Understanding ZATCA e-invoicing requirements is essential for businesses in Saudi Arabia. This guide covers everything you need to know about achieving compliance with Odoo.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">June 22, 2023</span>
                        <Link href="/blog/zatca-compliance-odoo" className="text-primary text-sm font-semibold flex items-center hover:underline">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl font-black text-[#000000] mb-4">Ready to Transform Your Business with Odoo ERP?</h2>
            <p className="text-lg text-gray-700 mb-6">
              Our certified Odoo experts can help you implement a tailored solution that meets your specific business requirements in Saudi Arabia.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  Get a Free Consultation
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  Explore Our Odoo Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
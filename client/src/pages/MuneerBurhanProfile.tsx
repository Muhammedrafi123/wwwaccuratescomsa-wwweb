import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { QRCodeSVG } from "qrcode.react";
import { Mail, Phone, MapPin, Globe, ArrowLeft, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import muneerPhoto from "@assets/WhatsApp Image 2025-10-20 at 14.10.44_42c7377f_1760953315029.jpg";

export default function MuneerBurhanProfile() {
  const profileUrl = `${window.location.origin}/muneer-burhan-riyadh`;

  const downloadQRCode = () => {
    const svg = document.getElementById("qr-code");
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL("image/png");
        
        const downloadLink = document.createElement("a");
        downloadLink.download = "muneer-burhan-qr-code.png";
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      
      img.src = "data:image/svg+xml;base64," + btoa(svgData);
    }
  };

  return (
    <>
      <Helmet>
        <title>Muneer Burhan - ERP Expert Riyadh | Odoo & Microsoft Dynamics Consultant</title>
        <meta name="description" content="Muneer Burhan - 27+ years of ERP expertise in Odoo, Microsoft Dynamics 365, and D365 F&O. Regional Odoo Representative for Riyadh, Saudi Arabia." />
        <meta name="keywords" content="Muneer Burhan, ERP Expert Riyadh, Odoo Consultant, Microsoft Dynamics 365, D365 Consultant Saudi Arabia" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Back to Home Link */}
          <Link href="/">
            <Button variant="ghost" className="mb-6" data-testid="link-home">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Accurates Website
            </Button>
          </Link>

          <Card className="overflow-hidden shadow-2xl">
            <CardContent className="p-0">
              {/* Header Section with Background */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 px-8 py-12 text-white">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                  {/* Profile Photo - Circular like LinkedIn */}
                  <div className="flex-shrink-0">
                    <img 
                      src={muneerPhoto} 
                      alt="Muneer Burhan" 
                      className="w-40 h-40 rounded-full border-4 border-white shadow-xl object-cover object-center"
                      style={{ objectPosition: 'center 30%' }}
                      data-testid="img-profile-photo"
                    />
                  </div>
                  
                  {/* Name and Title */}
                  <div className="text-center md:text-left flex-grow">
                    <h1 className="text-4xl font-bold mb-2" data-testid="text-name">Muneer Burhan</h1>
                    <p className="text-xl text-blue-100 mb-4" data-testid="text-title">ERP Expert, Riyadh</p>
                    <p className="text-lg text-blue-50" data-testid="text-tagline">
                      Empowering Saudi businesses with 27+ years of ERP excellence
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information Bar */}
              <div className="bg-white dark:bg-slate-800 px-8 py-6 border-b border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <span data-testid="text-location">Riyadh, Saudi Arabia</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <a href="mailto:muneer.burhan@accurates.sa" className="hover:text-blue-600 dark:hover:text-blue-400 transition" data-testid="link-email">
                      muneer.burhan@accurates.sa
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <a href="tel:+966504487404" className="hover:text-blue-600 dark:hover:text-blue-400 transition" data-testid="link-phone">
                      +966 50 448 7404
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <a href="https://www.accurates.com.sa" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition" data-testid="link-website">
                      www.accurates.com.sa
                    </a>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="px-8 py-8">
                {/* Profile Overview */}
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4" data-testid="heading-overview">Profile Overview</h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed" data-testid="text-overview">
                    With more than 27 years of proven expertise in ERP systems, Muneer Burhan is a seasoned IT professional specializing in Microsoft Dynamics 365 (D365), Dynamics AX, Great Plains, and Odoo ERP. His career spans leadership roles in ERP implementation, consulting, and IT management across major organizations in Saudi Arabia and India.
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
                    As part of Accurates Management System, Muneer serves as an ERP Expert and Regional Odoo Representative for Riyadh, Jeddah, and the Central Region of Saudi Arabia. He supports organizations in adopting Odoo ERP and other digital transformation solutions that streamline operations, enhance visibility, and drive business growth.
                  </p>
                </section>

                <Separator className="my-8" />

                {/* Areas of Expertise */}
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4" data-testid="heading-expertise">Areas of Expertise</h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      "Odoo ERP Consultation, Sales, and Implementation",
                      "Microsoft Dynamics 365 Finance & Operations (D365 F&O)",
                      "Dynamics AX and Great Plains (GP) Implementation",
                      "ERP Consulting and Project Management",
                      "Business Process Reengineering",
                      "Data and Financial Analysis",
                      "Information Systems Audit and Integration",
                      "End-User Training and Knowledge Transfer",
                      "AMC and Support Service Management"
                    ].map((expertise, index) => (
                      <li key={index} className="flex items-start gap-2" data-testid={`text-expertise-${index}`}>
                        <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                        <span className="text-slate-700 dark:text-slate-300">{expertise}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <Separator className="my-8" />

                {/* Professional Background */}
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4" data-testid="heading-background">Professional Background</h2>
                  <p className="text-slate-700 dark:text-slate-300 mb-4">
                    Over nearly three decades, Muneer has served in key positions such as:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "ERP Expert (Odoo & Microsoft D365) – Accurates Management System, Saudi Arabia",
                      "Microsoft D365 Consultant – Gulf Dream IT Solutions, Riyadh",
                      "Microsoft Dynamics Consultant – AiN Technologies, Riyadh",
                      "Group IT Manager – Asel Arabia Group and Al-Ohali Holding Group",
                      "IT Manager – UNICOIL – Zamil and Al Rasheed, Jubail",
                      "Sr. Consultant & ERP Operations Manager – Compusoft Co. Ltd.",
                      "IT Head – Landmark Group, Jeddah"
                    ].map((position, index) => (
                      <li key={index} className="flex items-start gap-2" data-testid={`text-position-${index}`}>
                        <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                        <span className="text-slate-700 dark:text-slate-300">{position}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-slate-700 dark:text-slate-300 mt-4">
                    His extensive experience includes managing full-cycle ERP implementations, leading IT transformation initiatives, and delivering customized ERP solutions for diverse industries across Saudi Arabia.
                  </p>
                </section>

                <Separator className="my-8" />

                {/* Certifications */}
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4" data-testid="heading-certifications">Certifications & Training</h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      "MB-700: Microsoft Dynamics 365 Finance and Operations Apps Solution Architect",
                      "Certified CAAS, CIS, and Implementation Specialist",
                      "IIM Syllabus Certified and Faculty Certified",
                      "PMP Trained and Sibel Trained Professional",
                      "Distinguished Toastmaster (DTM)"
                    ].map((cert, index) => (
                      <li key={index} className="flex items-start gap-2" data-testid={`text-certification-${index}`}>
                        <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                        <span className="text-slate-700 dark:text-slate-300">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <Separator className="my-8" />

                {/* Languages */}
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4" data-testid="heading-languages">Languages</h2>
                  <p className="text-slate-700 dark:text-slate-300" data-testid="text-languages">
                    Fluent in Arabic, English, Hindi, Urdu, Kannada, and Tamil — enabling smooth communication with diverse client teams across the Gulf region.
                  </p>
                </section>

                <Separator className="my-8" />

                {/* Professional Approach */}
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4" data-testid="heading-approach">Professional Approach</h2>
                  <p className="text-slate-700 dark:text-slate-300" data-testid="text-approach">
                    Muneer follows a client-first, results-driven approach, focusing on accurate requirement gathering, process standardization, and delivering robust ERP solutions — including Odoo ERP — tailored to each organization's operational needs. His deep understanding of ERP ecosystems helps businesses enhance efficiency, ensure compliance, and achieve long-term sustainability.
                  </p>
                </section>

                <Separator className="my-8" />

                {/* QR Code Section */}
                <section className="bg-slate-50 dark:bg-slate-900 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 text-center" data-testid="heading-qr">Digital Business Card</h2>
                  <p className="text-slate-600 dark:text-slate-400 text-center mb-6">
                    Scan this QR code with your mobile device to save contact information or share this profile
                  </p>
                  <div className="flex flex-col items-center gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-lg">
                      <QRCodeSVG 
                        id="qr-code"
                        value={profileUrl}
                        size={200}
                        level="H"
                        includeMargin={true}
                        data-testid="qr-code"
                      />
                    </div>
                    <Button onClick={downloadQRCode} variant="outline" data-testid="button-download-qr">
                      <Download className="mr-2 h-4 w-4" />
                      Download QR Code
                    </Button>
                    <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-md">
                      This QR code links directly to this profile page and can be printed on business cards or marketing materials
                    </p>
                  </div>
                </section>
              </div>

              {/* Footer CTA */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 px-8 py-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">Ready to Transform Your Business with ERP?</h3>
                <p className="text-blue-50 mb-6 max-w-2xl mx-auto">
                  Contact Muneer Burhan for expert consultation on Odoo ERP, Microsoft Dynamics 365, and digital transformation solutions
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button size="lg" variant="secondary" data-testid="button-contact">
                      Get in Touch
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-blue-600" data-testid="button-visit-website">
                      Visit Accurates Website
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

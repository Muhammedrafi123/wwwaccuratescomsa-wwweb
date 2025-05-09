import { SVGProps } from "react";

export function HeroSlide1(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="600" height="400" rx="12" fill="#f8f9fc" />
      
      {/* Decorative Elements */}
      <circle cx="150" cy="80" r="60" fill="#1ea18c" fillOpacity="0.1" />
      <circle cx="400" cy="300" r="80" fill="#714B67" fillOpacity="0.1" />
      
      {/* Computer / Dashboard */}
      <rect x="150" y="100" width="300" height="200" rx="8" fill="#ffffff" stroke="#E5E7EB" strokeWidth="2" />
      <rect x="150" y="100" width="300" height="30" rx="8" fill="#714B67" />
      <circle cx="165" cy="115" r="5" fill="#ff6b6b" />
      <circle cx="185" cy="115" r="5" fill="#ffdd59" />
      <circle cx="205" cy="115" r="5" fill="#1ea18c" />
      
      {/* Dashboard Content */}
      <rect x="170" y="150" width="120" height="60" rx="4" fill="#F3F4F6" />
      <rect x="180" y="160" width="80" height="8" rx="2" fill="#1ea18c" />
      <rect x="180" y="175" width="100" height="5" rx="2" fill="#9CA3AF" />
      <rect x="180" y="185" width="90" height="5" rx="2" fill="#9CA3AF" />
      <rect x="180" y="195" width="60" height="5" rx="2" fill="#9CA3AF" />
      
      <rect x="310" y="150" width="120" height="60" rx="4" fill="#F3F4F6" />
      <rect x="320" y="160" width="80" height="8" rx="2" fill="#714B67" />
      <rect x="320" y="175" width="100" height="5" rx="2" fill="#9CA3AF" />
      <rect x="320" y="185" width="90" height="5" rx="2" fill="#9CA3AF" />
      <rect x="320" y="195" width="60" height="5" rx="2" fill="#9CA3AF" />
      
      <rect x="170" y="220" width="260" height="60" rx="4" fill="#F3F4F6" />
      <rect x="190" y="235" width="220" height="8" rx="2" fill="#1ea18c" />
      <rect x="190" y="255" width="180" height="5" rx="2" fill="#9CA3AF" />
      
      {/* Odoo Logo */}
      <g transform="translate(440, 30) scale(0.3)">
        <circle cx="50" cy="50" r="50" fill="#714B67" />
        <circle cx="50" cy="50" r="25" fill="#ffffff" fillOpacity="0.3" />
      </g>
      
      {/* Text */}
      <text x="300" y="340" textAnchor="middle" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="#1a2b42">
        Odoo ERP Dashboard
      </text>
    </svg>
  );
}

export function HeroSlide2(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="600" height="400" rx="12" fill="#f8f9fc" />
      
      {/* Decorative Elements */}
      <circle cx="450" cy="80" r="60" fill="#1ea18c" fillOpacity="0.1" />
      <circle cx="120" cy="320" r="80" fill="#714B67" fillOpacity="0.1" />
      
      {/* ZATCA Compliance Illustration */}
      <rect x="150" y="100" width="300" height="180" rx="8" fill="#ffffff" stroke="#E5E7EB" strokeWidth="2" />
      
      {/* Document */}
      <path d="M200 130 H350 C355 130 360 135 360 140 V240 C360 245 355 250 350 250 H200 C195 250 190 245 190 240 V140 C190 135 195 130 200 130 Z" fill="#ffffff" stroke="#E5E7EB" strokeWidth="1" />
      
      {/* QR Code (simplified) */}
      <rect x="320" y="140" width="30" height="30" rx="2" fill="#714B67" />
      <rect x="323" y="143" width="8" height="8" fill="#ffffff" />
      <rect x="339" y="143" width="8" height="8" fill="#ffffff" />
      <rect x="323" y="159" width="8" height="8" fill="#ffffff" />
      <rect x="331" y="151" width="8" height="8" fill="#ffffff" />
      
      {/* Document Content Lines */}
      <rect x="200" y="140" width="110" height="10" rx="2" fill="#1ea18c" />
      <rect x="200" y="160" width="90" height="6" rx="2" fill="#D1D5DB" />
      <rect x="200" y="175" width="100" height="6" rx="2" fill="#D1D5DB" />
      <rect x="200" y="190" width="95" height="6" rx="2" fill="#D1D5DB" />
      <rect x="200" y="205" width="85" height="6" rx="2" fill="#D1D5DB" />
      <rect x="200" y="220" width="105" height="6" rx="2" fill="#D1D5DB" />
      <rect x="200" y="235" width="80" height="6" rx="2" fill="#D1D5DB" />
      
      {/* ZATCA Logo (simplified) */}
      <rect x="240" y="270" width="120" height="30" rx="15" fill="#714B67" />
      <text x="300" y="290" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="#ffffff">
        ZATCA
      </text>
      
      {/* Text */}
      <text x="300" y="340" textAnchor="middle" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="#1a2b42">
        E-Invoice Compliance
      </text>
    </svg>
  );
}

export function HeroSlide3(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="600" height="400" rx="12" fill="#f8f9fc" />
      
      {/* Decorative Elements */}
      <circle cx="500" cy="330" r="60" fill="#1ea18c" fillOpacity="0.1" />
      <circle cx="90" cy="70" r="70" fill="#714B67" fillOpacity="0.1" />
      
      {/* Manufacturing Flow */}
      <rect x="120" y="150" width="360" height="100" rx="8" fill="#ffffff" stroke="#E5E7EB" strokeWidth="2" />
      
      {/* Process Steps */}
      <circle cx="150" cy="200" r="25" fill="#1ea18c" fillOpacity="0.2" stroke="#1ea18c" strokeWidth="2" />
      <circle cx="250" cy="200" r="25" fill="#1ea18c" fillOpacity="0.2" stroke="#1ea18c" strokeWidth="2" />
      <circle cx="350" cy="200" r="25" fill="#1ea18c" fillOpacity="0.2" stroke="#1ea18c" strokeWidth="2" />
      <circle cx="450" cy="200" r="25" fill="#1ea18c" fillOpacity="0.2" stroke="#1ea18c" strokeWidth="2" />
      
      {/* Connecting Lines */}
      <line x1="175" y1="200" x2="225" y2="200" stroke="#1ea18c" strokeWidth="2" strokeDasharray="5,3" />
      <line x1="275" y1="200" x2="325" y2="200" stroke="#1ea18c" strokeWidth="2" strokeDasharray="5,3" />
      <line x1="375" y1="200" x2="425" y2="200" stroke="#1ea18c" strokeWidth="2" strokeDasharray="5,3" />
      
      {/* Icons (simplified) */}
      <path d="M150 190 L145 200 L150 210 L155 200 Z" fill="#ffffff" />
      <rect x="245" y="195" width="10" height="10" rx="1" fill="#ffffff" />
      <circle cx="350" cy="200" r="10" fill="#ffffff" />
      <path d="M445 195 L455 195 L455 205 L445 205 Z" fill="#ffffff" />
      
      {/* Text Labels */}
      <text x="150" y="240" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#1a2b42">
        Design
      </text>
      <text x="250" y="240" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#1a2b42">
        Produce
      </text>
      <text x="350" y="240" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#1a2b42">
        Control
      </text>
      <text x="450" y="240" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#1a2b42">
        Ship
      </text>
      
      {/* Title */}
      <text x="300" y="340" textAnchor="middle" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="#1a2b42">
        Manufacturing & Operations
      </text>
    </svg>
  );
}
import { SVGProps } from "react";

export default function OdooBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="1200" height="300" fill="url(#banner-gradient)" />
      
      {/* Background Pattern */}
      <path
        d="M0 0L1200 0L1200 300L0 300L0 0Z"
        fill="url(#grid-pattern)"
        fillOpacity="0.3"
      />
      
      {/* Abstract Shapes */}
      <circle cx="1000" cy="80" r="120" fill="#1ea18c" fillOpacity="0.1" />
      <circle cx="1050" cy="250" r="80" fill="#714B67" fillOpacity="0.1" />
      <circle cx="200" cy="250" r="100" fill="#1ea18c" fillOpacity="0.1" />
      <circle cx="150" cy="50" r="70" fill="#714B67" fillOpacity="0.1" />
      
      {/* Title */}
      <text x="600" y="120" fontFamily="sans-serif" fontSize="46" fontWeight="bold" fill="white" textAnchor="middle">
        Odoo ERP Implementation
      </text>
      <text x="600" y="180" fontFamily="sans-serif" fontSize="32" fill="white" textAnchor="middle">
        in Saudi Arabia
      </text>
      
      {/* Decorative Elements */}
      <rect x="450" y="200" width="300" height="4" rx="2" fill="white" />
      
      {/* Small Decorative Circles */}
      <circle cx="380" cy="200" r="6" fill="#1ea18c" />
      <circle cx="820" cy="200" r="6" fill="#1ea18c" />
      
      {/* Odoo Icon Suggestion */}
      <circle cx="600" cy="240" r="25" fill="white" fillOpacity="0.9" />
      <circle cx="600" cy="240" r="20" fill="#714B67" />
      <circle cx="600" cy="240" r="10" fill="white" fillOpacity="0.5" />
      
      {/* Gradients and Patterns Definitions */}
      <defs>
        <linearGradient id="banner-gradient" x1="0" y1="0" x2="1200" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0c2340" />
          <stop offset="1" stopColor="#1a4166" />
        </linearGradient>
        
        <pattern id="grid-pattern" patternUnits="userSpaceOnUse" width="30" height="30" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="30" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
          <line x1="0" y1="0" x2="30" y2="0" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
        </pattern>
      </defs>
    </svg>
  );
}
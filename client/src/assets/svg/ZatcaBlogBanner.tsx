import { SVGProps } from "react";

export default function ZatcaBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="zatcaBlogBannerTitle"
      {...props}
    >
      <title id="zatcaBlogBannerTitle">ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#zatca-banner-gradient)" />
      
      {/* Background Pattern */}
      <path
        d="M0 0v320h1200V0H0z"
        fill="url(#zatca-banner-gradient)"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 139.491l60 10.726c60 10.943 180 31.83 300 5.473 120-26.572 240-100.056 360-89.33 120 10.51 240 105.529 360 126.632 120 21.319 240-31.83 300-57.96l60-26.132V0H0v139.491z"
        fill="#714B67"
        fillOpacity=".05"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 42.674l60 31.83c60 31.83 180 95.7 300 100.057 120 4.57 240-47.877 360-36.934 120 10.726 240 84.756 360 89.33 120 4.356 240-63.433 300-95.486l60-31.83V0H0v42.674z"
        fill="#1ea18c"
        fillOpacity=".05"
      />
      
      {/* ZATCA Title and Elements */}
      <g>
        {/* ZATCA Logo (simplified representation) */}
        <rect x="150" y="120" width="180" height="80" rx="8" fill="#714B67" />
        <text x="240" y="172" fontFamily="sans-serif" fontSize="28" fill="white" textAnchor="middle" fontWeight="bold">ZATCA</text>
        
        {/* E-Invoice Icon */}
        <rect x="400" y="120" width="80" height="80" rx="40" fill="#1ea18c" />
        <path d="M425 160h30M425 140h30M425 180h30" stroke="white" strokeWidth="4" strokeLinecap="round" />
        
        {/* Arrow */}
        <path d="M500 160h100" stroke="#714B67" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" />
        
        {/* Odoo Logo (simplified) */}
        <circle cx="650" cy="160" r="40" fill="#714B67" />
        <text x="650" y="168" fontFamily="sans-serif" fontSize="16" fill="white" textAnchor="middle" fontWeight="bold">Odoo</text>
        
        {/* Another Arrow */}
        <path d="M700 160h100" stroke="#714B67" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" />
        
        {/* Compliance Icon */}
        <rect x="850" y="120" width="80" height="80" rx="40" fill="#1ea18c" />
        <path d="M865 165l20 20 30-30" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="zatca-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#f5f7fa" />
          <stop offset="1" stopColor="#e9f6f3" />
        </linearGradient>
      </defs>
    </svg>
  );
}
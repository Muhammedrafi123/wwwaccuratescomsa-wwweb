import { SVGProps } from "react";

export default function OdooBenefitsBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooBenefitsBannerTitle"
      {...props}
    >
      <title id="odooBenefitsBannerTitle">Benefits of Odoo ERP Implementation Services in Saudi Arabia</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#benefits-banner-gradient)" />
      
      {/* Background Pattern */}
      <path
        d="M0 0v320h1200V0H0z"
        fill="url(#benefits-banner-gradient)"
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
      
      {/* Benefits Icons and Elements */}
      <g>
        {/* Efficiency Icon */}
        <circle cx="300" cy="160" r="60" fill="#1ea18c" />
        <path d="M300 120v80M260 160h80" stroke="white" strokeWidth="6" strokeLinecap="round" />
        
        {/* Arrow */}
        <path d="M380 160h40" stroke="#714B67" strokeWidth="3" strokeLinecap="round" />
        
        {/* Cost Reduction Icon */}
        <circle cx="480" cy="160" r="60" fill="#714B67" />
        <path d="M480 120v80M460 140h40M460 180h40" stroke="white" strokeWidth="6" strokeLinecap="round" />
        
        {/* Arrow */}
        <path d="M560 160h40" stroke="#714B67" strokeWidth="3" strokeLinecap="round" />
        
        {/* Insights Icon */}
        <circle cx="660" cy="160" r="60" fill="#1ea18c" />
        <path d="M640 180l20-40 20 20 20-40" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Arrow */}
        <path d="M740 160h40" stroke="#714B67" strokeWidth="3" strokeLinecap="round" />
        
        {/* Growth Icon */}
        <circle cx="840" cy="160" r="60" fill="#714B67" />
        <path d="M820 180l20-20 20 20M840 160v-40" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="benefits-banner-gradient"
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
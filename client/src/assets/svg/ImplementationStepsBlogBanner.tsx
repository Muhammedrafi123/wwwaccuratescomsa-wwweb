import { SVGProps } from "react";

export default function ImplementationStepsBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="implementationStepsBannerTitle"
      {...props}
    >
      <title id="implementationStepsBannerTitle">Odoo Implementation Steps: A Comprehensive ERP Implementation Guide</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#steps-banner-gradient)" />
      
      {/* Hexagon Pattern */}
      <g opacity="0.2" fill="#1ea18c">
        {Array.from({ length: 30 }).map((_, i) => {
          const x = 40 + (i % 10) * 120;
          const y = 40 + Math.floor(i / 10) * 120;
          const r = 40;
          return (
            <path
              key={i}
              d={`M ${x} ${y-r} l ${r*0.866} ${r*0.5} l 0 ${r} l ${-r*0.866} ${r*0.5} l ${-r*0.866} ${-r*0.5} l 0 ${-r} z`}
            />
          );
        })}
      </g>
      
      {/* Title */}
      <text x="600" y="140" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        Odoo Implementation Steps
      </text>
      <text x="600" y="190" fontFamily="sans-serif" fontSize="24" fill="white" textAnchor="middle">
        A Comprehensive ERP Implementation Guide
      </text>
      
      {/* Decorative Elements - Steps */}
      <g opacity="0.8">
        <circle cx="350" cy="250" r="15" fill="#1ea18c" />
        <text x="350" y="255" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">1</text>
        <rect x="378" y="247" width="40" height="6" rx="3" fill="#1ea18c" />
        
        <circle cx="450" cy="250" r="15" fill="#1ea18c" />
        <text x="450" y="255" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">2</text>
        <rect x="478" y="247" width="40" height="6" rx="3" fill="#1ea18c" />
        
        <circle cx="550" cy="250" r="15" fill="#1ea18c" />
        <text x="550" y="255" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">3</text>
        <rect x="578" y="247" width="40" height="6" rx="3" fill="#1ea18c" />
        
        <circle cx="650" cy="250" r="15" fill="#1ea18c" />
        <text x="650" y="255" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">4</text>
        <rect x="678" y="247" width="40" height="6" rx="3" fill="#1ea18c" />
        
        <circle cx="750" cy="250" r="15" fill="#1ea18c" />
        <text x="750" y="255" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">5</text>
        <rect x="778" y="247" width="40" height="6" rx="3" fill="#1ea18c" />
        
        <circle cx="850" cy="250" r="15" fill="#1ea18c" />
        <text x="850" y="255" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">6</text>
      </g>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="steps-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#092242" />
          <stop offset="1" stopColor="#093432" />
        </linearGradient>
      </defs>
    </svg>
  );
}
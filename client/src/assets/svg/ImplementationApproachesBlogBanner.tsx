import { SVGProps } from "react";

export default function ImplementationApproachesBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="implementationApproachesBannerTitle"
      {...props}
    >
      <title id="implementationApproachesBannerTitle">ERP Implementation Approaches: Choosing the Best Strategy for Your Business</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#approaches-banner-gradient)" />
      
      {/* Abstract Background Elements */}
      <path 
        d="M0,160 C200,100 400,220 600,130 C800,40 1000,180 1200,100 L1200,320 L0,320 Z" 
        fill="rgba(255, 255, 255, 0.03)" 
      />
      <circle cx="250" cy="100" r="180" fill="rgba(255, 255, 255, 0.03)" />
      <circle cx="950" cy="250" r="120" fill="rgba(255, 255, 255, 0.02)" />
      
      {/* Strategy Flow Graphics */}
      <g opacity="0.7" stroke="white" strokeWidth="2" fill="none">
        {/* Phased Implementation Line */}
        <path d="M250,180 L350,180 L350,200 L450,200" strokeDasharray="5,5" />
        <rect x="200" y="160" width="40" height="40" rx="5" fill="rgba(30, 161, 140, 0.5)" />
        <rect x="270" y="160" width="40" height="40" rx="5" fill="rgba(30, 161, 140, 0.5)" />
        <rect x="460" y="180" width="40" height="40" rx="5" fill="rgba(30, 161, 140, 0.5)" />
        
        {/* Big Bang Implementation Line */}
        <path d="M600,120 L700,120 L800,120" />
        <rect x="570" y="100" width="40" height="40" rx="5" fill="rgba(113, 75, 103, 0.5)" />
        <rect x="810" y="100" width="40" height="40" rx="5" fill="rgba(113, 75, 103, 0.5)" />
      </g>
      
      {/* Title */}
      <text x="600" y="130" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        ERP Implementation Approaches
      </text>
      <text x="600" y="180" fontFamily="sans-serif" fontSize="28" fill="white" textAnchor="middle">
        Choosing the Best Strategy for Your Business
      </text>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="approaches-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#128277" />
          <stop offset="1" stopColor="#0d3a4e" />
        </linearGradient>
      </defs>
    </svg>
  );
}
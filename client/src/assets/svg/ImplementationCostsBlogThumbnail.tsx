import { SVGProps } from "react";

export default function ImplementationCostsBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#costs-thumb-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="costs-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#costs-dots)" />
      
      {/* Cost Icon */}
      <g opacity="0.9" transform="translate(175, 55)">
        <circle cx="25" cy="25" r="25" fill="#1ea18c" opacity="0.8" />
        <path 
          d="M25 10 L25 40 M18 15 L32 15 M18 35 L32 35" 
          stroke="white" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
        />
      </g>
      
      {/* Title */}
      <text x="200" y="120" fontFamily="sans-serif" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
        Odoo Implementation
      </text>
      <text x="200" y="145" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        Costs Breakdown
      </text>
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="costs-thumb-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#08645d" stopOpacity="0.9" />
          <stop offset="1" stopColor="#064447" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
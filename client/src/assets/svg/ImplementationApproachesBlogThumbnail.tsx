import { SVGProps } from "react";

export default function ImplementationApproachesBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#approaches-thumb-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="approaches-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#approaches-dots)" />
      
      {/* Implementation Approach Graphics */}
      <g opacity="0.9" transform="translate(160, 40)">
        {/* Phased Approach */}
        <rect x="0" y="0" width="15" height="15" rx="2" fill="white" />
        <rect x="20" y="0" width="15" height="15" rx="2" fill="white" />
        <rect x="40" y="0" width="15" height="15" rx="2" fill="white" />
        <rect x="60" y="0" width="15" height="15" rx="2" fill="white" />
        <path d="M7.5 0 L7.5 40 M27.5 0 L27.5 40 M47.5 0 L47.5 40 M67.5 0 L67.5 40" stroke="white" strokeWidth="1" strokeDasharray="2,2" />
        
        {/* Implementation Types */}
        <circle cx="7.5" cy="55" r="7" stroke="white" strokeWidth="1.5" fill="rgba(30, 161, 140, 0.6)" />
        <circle cx="27.5" cy="55" r="7" stroke="white" strokeWidth="1.5" fill="rgba(113, 75, 103, 0.6)" />
        <circle cx="47.5" cy="55" r="7" stroke="white" strokeWidth="1.5" fill="rgba(30, 161, 140, 0.6)" />
        <circle cx="67.5" cy="55" r="7" stroke="white" strokeWidth="1.5" fill="rgba(113, 75, 103, 0.6)" />
      </g>
      
      {/* Title */}
      <text x="200" y="130" fontFamily="sans-serif" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
        ERP Implementation
      </text>
      <text x="200" y="155" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        Approaches
      </text>
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="approaches-thumb-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#128277" stopOpacity="0.9" />
          <stop offset="1" stopColor="#0d3a4e" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
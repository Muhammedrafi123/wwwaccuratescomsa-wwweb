import { SVGProps } from "react";

export default function ImplementationStepsBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#steps-thumb-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="steps-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#steps-dots)" />
      
      {/* Hexagon Background Pattern */}
      <g opacity="0.15" fill="#1ea18c">
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 100 + (i % 3) * 100;
          const y = 40 + Math.floor(i / 3) * 80;
          const r = 20;
          return (
            <path
              key={i}
              d={`M ${x} ${y-r} l ${r*0.866} ${r*0.5} l 0 ${r} l ${-r*0.866} ${r*0.5} l ${-r*0.866} ${-r*0.5} l 0 ${-r} z`}
            />
          );
        })}
      </g>
      
      {/* Steps Icons */}
      <g opacity="0.9">
        <circle cx="160" cy="70" r="10" fill="#1ea18c" />
        <text x="160" y="74" fontFamily="sans-serif" fontSize="10" fill="white" textAnchor="middle">1</text>
        
        <circle cx="200" cy="70" r="10" fill="#1ea18c" />
        <text x="200" y="74" fontFamily="sans-serif" fontSize="10" fill="white" textAnchor="middle">2</text>
        
        <circle cx="240" cy="70" r="10" fill="#1ea18c" />
        <text x="240" y="74" fontFamily="sans-serif" fontSize="10" fill="white" textAnchor="middle">3</text>
      </g>
      
      {/* Title */}
      <text x="200" y="120" fontFamily="sans-serif" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
        Odoo Implementation
      </text>
      <text x="200" y="145" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        Steps Guide
      </text>
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="steps-thumb-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#092242" stopOpacity="0.9" />
          <stop offset="1" stopColor="#093432" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
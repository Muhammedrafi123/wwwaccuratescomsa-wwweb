import { SVGProps } from "react";

export default function OdooVsErpnextBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#vs-thumb-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="vs-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#vs-dots)" />
      
      {/* Comparison Graphics */}
      <g opacity="0.9">
        <rect x="100" y="50" width="70" height="40" rx="5" fill="rgba(30, 161, 140, 0.7)" />
        <rect x="230" y="50" width="70" height="40" rx="5" fill="rgba(113, 75, 103, 0.7)" />
        <circle cx="200" cy="70" r="15" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1" />
      </g>
      
      {/* Labels */}
      <text x="135" y="75" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
        Odoo
      </text>
      <text x="265" y="75" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
        ERPNext
      </text>
      <text x="200" y="75" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">
        VS
      </text>
      
      {/* Title */}
      <text x="200" y="130" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
        ERP Solution
      </text>
      <text x="200" y="150" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Comparison
      </text>
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="vs-thumb-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0a1e2b" stopOpacity="0.9" />
          <stop offset="1" stopColor="#0c2e31" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
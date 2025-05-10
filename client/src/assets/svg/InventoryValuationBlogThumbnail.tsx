import { SVGProps } from "react";

export default function InventoryValuationBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#inventory-thumb-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="inventory-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#inventory-dots)" />
      
      {/* Inventory Graphics */}
      <g opacity="0.8" fill="#1ea18c">
        {/* Inventory Box Icon */}
        <rect x="170" y="50" width="60" height="60" rx="4" stroke="white" strokeWidth="2" fill="none" />
        <line x1="170" y1="70" x2="230" y2="70" stroke="white" strokeWidth="2" />
        <line x1="190" y1="50" x2="190" y2="110" stroke="white" strokeWidth="2" />
        
        {/* Dollar Sign for Valuation */}
        <text x="200" y="95" fontFamily="sans-serif" fontSize="20" fill="white" textAnchor="middle">$</text>
      </g>
      
      {/* Title */}
      <text x="200" y="135" fontFamily="sans-serif" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
        Inventory Valuation
      </text>
      <text x="200" y="155" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        in Odoo 14
      </text>
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="inventory-thumb-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#114084" stopOpacity="0.9" />
          <stop offset="1" stopColor="#093432" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
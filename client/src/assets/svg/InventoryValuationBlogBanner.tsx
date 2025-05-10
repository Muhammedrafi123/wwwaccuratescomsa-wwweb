import { SVGProps } from "react";

export default function InventoryValuationBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="inventoryValuationBannerTitle"
      {...props}
    >
      <title id="inventoryValuationBannerTitle">Inventory Valuation in Odoo 14: Understanding Your Stock Value</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#inventory-banner-gradient)" />
      
      {/* Grid Pattern */}
      <pattern id="grid-pattern" width="50" height="50" patternUnits="userSpaceOnUse">
        <rect width="50" height="50" fill="none" stroke="white" strokeOpacity="0.05" />
      </pattern>
      <rect width="1200" height="320" fill="url(#grid-pattern)" />
      
      {/* Abstract Inventory Graphics */}
      <g opacity="0.2" fill="#1ea18c">
        {/* Boxes */}
        <rect x="100" y="100" width="80" height="80" rx="4" />
        <rect x="100" y="190" width="80" height="80" rx="4" />
        <rect x="190" y="100" width="80" height="80" rx="4" />
        <rect x="190" y="190" width="80" height="80" rx="4" />
        
        {/* Analytics */}
        <path d="M930 180 L930 240 L1050 240 L1050 120 L990 120 L990 180 L930 180" />
        <path d="M950 200 L950 220 L970 220 L970 200 L950 200" />
        <path d="M980 170 L980 220 L1000 220 L1000 170 L980 170" />
        <path d="M1010 150 L1010 220 L1030 220 L1030 150 L1010 150" />
      </g>
      
      {/* Dollar Signs and Value indicators */}
      <text x="145" y="145" fontFamily="sans-serif" fontSize="24" fill="white" textAnchor="middle" opacity="0.6">$</text>
      <text x="235" y="145" fontFamily="sans-serif" fontSize="24" fill="white" textAnchor="middle" opacity="0.6">$</text>
      <text x="145" y="235" fontFamily="sans-serif" fontSize="24" fill="white" textAnchor="middle" opacity="0.6">$</text>
      <text x="235" y="235" fontFamily="sans-serif" fontSize="24" fill="white" textAnchor="middle" opacity="0.6">$</text>
      
      {/* Title */}
      <text x="600" y="140" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        Inventory Valuation in Odoo 14
      </text>
      <text x="600" y="190" fontFamily="sans-serif" fontSize="24" fill="white" textAnchor="middle">
        Understanding Your Stock Value
      </text>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="inventory-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#114084" />
          <stop offset="1" stopColor="#093432" />
        </linearGradient>
      </defs>
    </svg>
  );
}
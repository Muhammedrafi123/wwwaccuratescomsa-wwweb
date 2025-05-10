import { SVGProps } from "react";

export default function ZatcaBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#zatca-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="zatca-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#zatca-dots)" />
      
      {/* ZATCA Symbol */}
      <rect x="165" y="50" width="70" height="40" rx="4" fill="#714B67" />
      <text x="200" y="75" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
        ZATCA
      </text>
      
      {/* Title */}
      <text x="200" y="115" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        E-Invoicing in Odoo
      </text>
      <text x="200" y="140" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        for Saudi Businesses
      </text>
      
      {/* Decorative Elements */}
      <circle cx="200" cy="170" r="5" fill="#1ea18c" />
      <circle cx="220" cy="170" r="5" fill="#714B67" />
      <circle cx="180" cy="170" r="5" fill="white" opacity="0.5" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="zatca-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#47354e" stopOpacity="0.9" />
          <stop offset="1" stopColor="#47354e" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
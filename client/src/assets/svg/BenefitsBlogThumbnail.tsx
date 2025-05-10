import { SVGProps } from "react";

export default function BenefitsBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#benefits-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="benefits-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#benefits-dots)" />
      
      {/* Benefits Icon - Chart */}
      <rect x="160" y="45" width="15" height="40" rx="2" fill="#1ea18c" />
      <rect x="185" y="35" width="15" height="50" rx="2" fill="#714B67" />
      <rect x="210" y="55" width="15" height="30" rx="2" fill="#1ea18c" />
      <rect x="235" y="25" width="15" height="60" rx="2" fill="#714B67" />
      
      {/* Title */}
      <text x="200" y="110" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        Benefits of Odoo
      </text>
      <text x="200" y="135" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        ERP Implementation
      </text>
      
      {/* Decorative Elements */}
      <circle cx="200" cy="170" r="5" fill="#1ea18c" />
      <circle cx="220" cy="170" r="5" fill="#714B67" />
      <circle cx="180" cy="170" r="5" fill="white" opacity="0.5" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="benefits-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#344c53" stopOpacity="0.9" />
          <stop offset="1" stopColor="#344c53" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
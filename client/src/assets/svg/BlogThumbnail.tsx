import { SVGProps } from "react";

export default function BlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="400" height="200" rx="8" fill="#F5F8FF" />
      
      {/* Background Elements */}
      <rect x="0" y="0" width="400" height="200" rx="8" fill="#0c2340" />
      <rect x="0" y="0" width="400" height="200" rx="8" fill="url(#grad1)" />
      
      {/* Dots Pattern */}
      <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#dots)" />
      
      {/* Title */}
      <text x="200" y="80" fontFamily="sans-serif" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">
        Odoo ERP Implementation
      </text>
      <text x="200" y="110" fontFamily="sans-serif" fontSize="16" fill="white" textAnchor="middle">
        in Saudi Arabia
      </text>
      
      {/* Decorative Elements */}
      <circle cx="200" cy="150" r="5" fill="#1ea18c" />
      <circle cx="220" cy="150" r="5" fill="#714B67" />
      <circle cx="180" cy="150" r="5" fill="white" opacity="0.5" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="grad1" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0c2340" stopOpacity="0.9" />
          <stop offset="1" stopColor="#0c2340" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
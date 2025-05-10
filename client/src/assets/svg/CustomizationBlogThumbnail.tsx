import { SVGProps } from "react";

export default function CustomizationBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#customization-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="customization-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#customization-dots)" />
      
      {/* Customization Icon - Gear & Wrench */}
      <circle cx="200" cy="60" r="20" stroke="#1ea18c" strokeWidth="3" fill="none" />
      <path d="M200 40v5M220 60h-5M200 80v-5M180 60h5M213 47l-3 3M213 73l-3-3M187 73l3-3M187 47l3 3" stroke="#1ea18c" strokeWidth="2" strokeLinecap="round" />
      <path d="M170 75l15-15" stroke="#714B67" strokeWidth="4" strokeLinecap="round" />
      <path d="M160 70a5 5 0 0 1 10 0v5a5 5 0 0 1-10 0v-5z" fill="#714B67" />
      
      {/* Title */}
      <text x="200" y="110" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        Customizing Odoo for
      </text>
      <text x="200" y="135" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        Saudi Arabian Business
      </text>
      
      {/* Decorative Elements */}
      <circle cx="200" cy="170" r="5" fill="#1ea18c" />
      <circle cx="220" cy="170" r="5" fill="#714B67" />
      <circle cx="180" cy="170" r="5" fill="white" opacity="0.5" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="customization-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4a2849" stopOpacity="0.9" />
          <stop offset="1" stopColor="#4a2849" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
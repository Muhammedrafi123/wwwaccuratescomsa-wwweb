import { SVGProps } from "react";

export default function ImplementationServicesBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#services-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="services-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#services-dots)" />
      
      {/* Implementation Icon */}
      <circle cx="200" cy="60" r="25" fill="#1ea18c" />
      <path d="M190 60h20M200 50v20" stroke="white" strokeWidth="3" strokeLinecap="round" />
      
      {/* Title */}
      <text x="200" y="110" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        Odoo Implementation
      </text>
      <text x="200" y="135" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        Services in Saudi Arabia
      </text>
      
      {/* Decorative Elements */}
      <circle cx="200" cy="170" r="5" fill="#1ea18c" />
      <circle cx="220" cy="170" r="5" fill="#714B67" />
      <circle cx="180" cy="170" r="5" fill="white" opacity="0.5" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="services-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#085e54" stopOpacity="0.9" />
          <stop offset="1" stopColor="#085e54" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
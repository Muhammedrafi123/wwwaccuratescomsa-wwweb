import { SVGProps } from "react";

export default function PartnerBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#partner-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="partner-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#partner-dots)" />
      
      {/* Partner Badge */}
      <circle cx="200" cy="70" r="30" fill="#714B67" />
      <text x="200" y="75" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">
        ODOO
      </text>
      <text x="200" y="90" fontFamily="sans-serif" fontSize="8" fill="white" textAnchor="middle" fontWeight="bold">
        PARTNER
      </text>
      
      {/* Title */}
      <text x="200" y="130" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        Choosing the Right
      </text>
      <text x="200" y="155" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
        Odoo Partner in KSA
      </text>
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="partner-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0c1e40" stopOpacity="0.9" />
          <stop offset="1" stopColor="#0c1e40" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
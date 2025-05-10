import { SVGProps } from "react";

export default function OdooPartnerBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooPartnerBlogBannerTitle"
      {...props}
    >
      <title id="odooPartnerBlogBannerTitle">How to Choose the Right Odoo Partner in Saudi Arabia</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#partner-banner-gradient)" />
      
      {/* Background Pattern */}
      <path
        d="M0 0v320h1200V0H0z"
        fill="url(#partner-banner-gradient)"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 139.491l60 10.726c60 10.943 180 31.83 300 5.473 120-26.572 240-100.056 360-89.33 120 10.51 240 105.529 360 126.632 120 21.319 240-31.83 300-57.96l60-26.132V0H0v139.491z"
        fill="#714B67"
        fillOpacity=".05"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 42.674l60 31.83c60 31.83 180 95.7 300 100.057 120 4.57 240-47.877 360-36.934 120 10.726 240 84.756 360 89.33 120 4.356 240-63.433 300-95.486l60-31.83V0H0v42.674z"
        fill="#1ea18c"
        fillOpacity=".05"
      />
      
      {/* Stars/dots pattern for background */}
      <g opacity="0.6">
        {Array.from({ length: 100 }).map((_, i) => (
          <circle
            key={i}
            cx={Math.random() * 1200}
            cy={Math.random() * 320}
            r={Math.random() * 1.5}
            fill="white"
          />
        ))}
      </g>
      
      {/* Banner Text */}
      <text x="600" y="140" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        How to Choose the Right Odoo Partner
      </text>
      <text x="600" y="190" fontFamily="sans-serif" fontSize="28" fill="white" textAnchor="middle">
        in Saudi Arabia
      </text>
      
      {/* Odoo Partner Symbol */}
      <circle cx="600" cy="240" r="20" fill="#714B67" />
      <text x="600" y="247" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">
        PARTNER
      </text>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="partner-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0c1e40" />
          <stop offset="1" stopColor="#142d5e" />
        </linearGradient>
      </defs>
    </svg>
  );
}
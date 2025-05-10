import { SVGProps } from "react";

export default function ImplementationCostsBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="implementationCostsBannerTitle"
      {...props}
    >
      <title id="implementationCostsBannerTitle">Comprehensive Breakdown of Odoo ERP Implementation Costs</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#costs-banner-gradient)" />
      
      {/* Circular Graphics */}
      <circle cx="950" cy="60" r="100" fill="rgba(255, 255, 255, 0.05)" />
      <circle cx="100" cy="250" r="70" fill="rgba(255, 255, 255, 0.03)" />
      <circle cx="1150" cy="280" r="40" fill="rgba(255, 255, 255, 0.05)" />
      <circle cx="600" cy="30" r="20" fill="rgba(255, 255, 255, 0.05)" />
      
      {/* Dollar Sign Graphics */}
      <g opacity="0.3" fill="#1ea18c">
        <path d="M550 130 C550 113.43 563.43 100 580 100 C596.57 100 610 113.43 610 130 C610 146.57 596.57 160 580 160 C563.43 160 550 146.57 550 130 Z M580 110 L580 150 M570 115 L590 115 M570 145 L590 145" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M650 130 C650 113.43 663.43 100 680 100 C696.57 100 710 113.43 710 130 C710 146.57 696.57 160 680 160 C663.43 160 650 146.57 650 130 Z M680 110 L680 150 M670 115 L690 115 M670 145 L690 145" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M450 130 C450 113.43 463.43 100 480 100 C496.57 100 510 113.43 510 130 C510 146.57 496.57 160 480 160 C463.43 160 450 146.57 450 130 Z M480 110 L480 150 M470 115 L490 115 M470 145 L490 145" stroke="white" strokeWidth="3" fill="none"/>
      </g>
      
      {/* Title */}
      <text x="600" y="130" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        Comprehensive Breakdown of Odoo ERP
      </text>
      <text x="600" y="180" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        Implementation Costs
      </text>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="costs-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#08645d" />
          <stop offset="1" stopColor="#064447" />
        </linearGradient>
      </defs>
    </svg>
  );
}
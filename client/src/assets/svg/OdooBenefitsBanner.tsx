import { SVGProps } from "react";

export default function OdooBenefitsBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooBenefitsBannerTitle"
      {...props}
    >
      <title id="odooBenefitsBannerTitle">Benefits of Odoo ERP Implementation Services in Saudi Arabia</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#benefits-banner-gradient)" />

      {/* Abstract Elements */}
      <circle cx="300" cy="160" r="150" fill="rgba(30, 161, 140, 0.1)" />
      <circle cx="900" cy="160" r="150" fill="rgba(113, 75, 103, 0.1)" />

      {/* Benefits Graphics */}
      <g opacity="0.8">
        <rect x="200" y="100" width="200" height="120" rx="10" fill="rgba(30, 161, 140, 0.5)" />
        <rect x="800" y="100" width="200" height="120" rx="10" fill="rgba(113, 75, 103, 0.5)" />
        <circle cx="600" cy="160" r="50" fill="white" fillOpacity="0.1" stroke="white" strokeWidth="2" />
      </g>

      {/* Benefits Icons */}
      <text x="300" y="170" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        Benefits
      </text>
      <text x="900" y="170" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        Odoo ERP
      </text>
      <text x="600" y="170" fontFamily="sans-serif" fontSize="28" fill="white" textAnchor="middle" fontWeight="bold">
        OF
      </text>

      {/* Title */}
      <text x="600" y="250" fontFamily="sans-serif" fontSize="24" fill="white" textAnchor="middle" fontWeight="bold">
        Implementation Services in Saudi Arabia
      </text>

      {/* Gradients */}
      <defs>
        <linearGradient
          id="benefits-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0a1e2b" />
          <stop offset="1" stopColor="#0c2e31" />
        </linearGradient>
      </defs>
    </svg>
  );
}
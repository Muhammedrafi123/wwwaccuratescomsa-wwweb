import { SVGProps } from "react";

export default function OdooProjectGuideBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooProjectGuideBannerTitle"
      {...props}
    >
      <title id="odooProjectGuideBannerTitle">Odoo Project Example: A Step-by-Step Guide with Odoo 17</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#project-banner-gradient)" />
      
      {/* Grid Pattern */}
      <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
      </pattern>
      <rect width="1200" height="320" fill="url(#grid)" />
      
      {/* Abstract Laptop/Project Graphics */}
      <g opacity="0.15" fill="white">
        {/* Abstract Laptop */}
        <rect x="380" y="120" width="440" height="280" rx="20" />
        <rect x="320" y="390" width="560" height="30" rx="15" />
      </g>
      
      {/* Project Steps Graphics - Circles and Lines */}
      <g stroke="rgba(30, 161, 140, 0.6)" strokeWidth="3" fill="none">
        <circle cx="250" cy="160" r="20" />
        <circle cx="350" cy="160" r="20" />
        <circle cx="450" cy="160" r="20" />
        <circle cx="550" cy="160" r="20" />
        <line x1="270" y1="160" x2="330" y2="160" />
        <line x1="370" y1="160" x2="430" y2="160" />
        <line x1="470" y1="160" x2="530" y2="160" />
      </g>
      <g fill="rgba(30, 161, 140, 0.6)">
        <text x="250" y="165" fontFamily="sans-serif" fontSize="16" textAnchor="middle" fill="white">1</text>
        <text x="350" y="165" fontFamily="sans-serif" fontSize="16" textAnchor="middle" fill="white">2</text>
        <text x="450" y="165" fontFamily="sans-serif" fontSize="16" textAnchor="middle" fill="white">3</text>
        <text x="550" y="165" fontFamily="sans-serif" fontSize="16" textAnchor="middle" fill="white">4</text>
      </g>
      
      {/* Odoo Logo Representation */}
      <g transform="translate(850, 140)">
        <circle cx="0" cy="0" r="40" fill="rgba(113, 75, 103, 0.6)" />
        <text x="0" y="5" fontFamily="sans-serif" fontSize="14" textAnchor="middle" fill="white">Odoo 17</text>
      </g>
      
      {/* Title */}
      <text x="600" y="100" fontFamily="sans-serif" fontSize="36" fill="white" textAnchor="middle" fontWeight="bold">
        Odoo Project Example
      </text>
      <text x="600" y="150" fontFamily="sans-serif" fontSize="28" fill="white" textAnchor="middle">
        A Step-by-Step Guide with Odoo 17
      </text>
      
      {/* Gradients */}
      <defs>
        <linearGradient
          id="project-banner-gradient"
          x1="0"
          y1="0"
          x2="1200"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0f2c33" />
          <stop offset="1" stopColor="#135142" />
        </linearGradient>
      </defs>
    </svg>
  );
}
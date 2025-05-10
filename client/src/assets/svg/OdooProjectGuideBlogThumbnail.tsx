import { SVGProps } from "react";

export default function OdooProjectGuideBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Background */}
      <rect width="400" height="200" fill="url(#project-thumb-grad)" />
      
      {/* Dots Pattern */}
      <pattern id="project-dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="white" opacity="0.1" />
      </pattern>
      <rect width="400" height="200" fill="url(#project-dots)" />
      
      {/* Project Steps Graphics */}
      <g stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" fill="none" opacity="0.9">
        <circle cx="140" cy="70" r="12" />
        <circle cx="180" cy="70" r="12" />
        <circle cx="220" cy="70" r="12" />
        <circle cx="260" cy="70" r="12" />
        <line x1="152" y1="70" x2="168" y2="70" />
        <line x1="192" y1="70" x2="208" y2="70" />
        <line x1="232" y1="70" x2="248" y2="70" />
      </g>
      <g fill="rgba(30, 161, 140, 0.8)">
        <text x="140" y="74" fontFamily="sans-serif" fontSize="10" textAnchor="middle" fill="white">1</text>
        <text x="180" y="74" fontFamily="sans-serif" fontSize="10" textAnchor="middle" fill="white">2</text>
        <text x="220" y="74" fontFamily="sans-serif" fontSize="10" textAnchor="middle" fill="white">3</text>
        <text x="260" y="74" fontFamily="sans-serif" fontSize="10" textAnchor="middle" fill="white">4</text>
      </g>
      
      {/* Title */}
      <text x="200" y="120" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
        Odoo 17 Project
      </text>
      <text x="200" y="145" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Step-by-Step Guide
      </text>
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="project-thumb-grad" x1="0" y1="0" x2="400" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0f2c33" stopOpacity="0.9" />
          <stop offset="1" stopColor="#135142" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
import { SVGProps } from "react";

export function OdooHrmsBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 400"
      fill="none"
      {...props}
    >
      {/* Background gradient */}
      <defs>
        <linearGradient id="backgroundGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1ea18c" />
          <stop offset="50%" stopColor="#168f7c" />
          <stop offset="100%" stopColor="#714b67" />
        </linearGradient>
        <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
        <linearGradient id="screenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#374151" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="1200" height="400" fill="url(#backgroundGradient)" />
      
      {/* Office building silhouette */}
      <path
        d="M50 350 L50 200 L150 200 L150 150 L250 150 L250 120 L350 120 L350 100 L450 100 L450 120 L550 120 L550 150 L650 150 L650 200 L750 200 L750 350 Z"
        fill="url(#buildingGradient)"
        opacity="0.9"
      />
      
      {/* Office building windows */}
      <rect x="80" y="220" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="105" y="220" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="80" y="250" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="105" y="250" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      
      <rect x="180" y="170" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="205" y="170" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="180" y="200" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="205" y="200" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      
      <rect x="280" y="140" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="305" y="140" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="280" y="170" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      <rect x="305" y="170" width="15" height="20" fill="#1ea18c" opacity="0.6" />
      
      {/* Central HRMS dashboard screen */}
      <rect x="650" y="80" width="200" height="130" rx="8" fill="url(#screenGradient)" />
      <rect x="665" y="95" width="170" height="100" rx="4" fill="#1ea18c" />
      
      {/* Screen content - HRMS dashboard */}
      <rect x="675" y="105" width="150" height="80" fill="white" opacity="0.9" />
      
      {/* Employee cards/profiles */}
      <rect x="685" y="115" width="30" height="25" fill="#f3f4f6" rx="2" />
      <circle cx="700" cy="125" r="6" fill="#1ea18c" />
      <rect x="685" y="145" width="25" height="3" fill="#374151" opacity="0.6" />
      
      <rect x="720" y="115" width="30" height="25" fill="#f3f4f6" rx="2" />
      <circle cx="735" cy="125" r="6" fill="#714b67" />
      <rect x="720" y="145" width="25" height="3" fill="#374151" opacity="0.6" />
      
      <rect x="755" y="115" width="30" height="25" fill="#f3f4f6" rx="2" />
      <circle cx="770" cy="125" r="6" fill="#1ea18c" />
      <rect x="755" y="145" width="25" height="3" fill="#374151" opacity="0.6" />
      
      <rect x="790" y="115" width="30" height="25" fill="#f3f4f6" rx="2" />
      <circle cx="805" cy="125" r="6" fill="#714b67" />
      <rect x="790" y="145" width="25" height="3" fill="#374151" opacity="0.6" />
      
      {/* Attendance chart */}
      <rect x="685" y="155" width="60" height="25" fill="#f3f4f6" />
      <path d="M690 175 L700 165 L710 170 L720 160 L730 165 L740 155" 
            stroke="#1ea18c" strokeWidth="2" fill="none" />
      
      {/* HR metrics bars */}
      <rect x="755" y="155" width="60" height="25" fill="#f3f4f6" />
      <rect x="760" y="170" width="6" height="8" fill="#1ea18c" />
      <rect x="770" y="165" width="6" height="13" fill="#714b67" />
      <rect x="780" y="160" width="6" height="18" fill="#1ea18c" />
      <rect x="790" y="168" width="6" height="10" fill="#714b67" />
      <rect x="800" y="162" width="6" height="16" fill="#1ea18c" />
      
      {/* Side screen - attendance kiosk */}
      <rect x="880" y="120" width="120" height="80" rx="6" fill="url(#screenGradient)" />
      <rect x="890" y="130" width="100" height="60" rx="3" fill="white" />
      
      {/* Kiosk interface */}
      <circle cx="940" cy="150" r="15" fill="#1ea18c" opacity="0.8" />
      <rect x="935" y="145" width="10" height="10" fill="white" />
      
      {/* Clock in/out buttons */}
      <rect x="910" y="170" width="25" height="8" fill="#22c55e" rx="2" />
      <rect x="945" y="170" width="25" height="8" fill="#ef4444" rx="2" />
      
      {/* Small dashboard screen */}
      <rect x="500" y="50" width="100" height="70" rx="4" fill="url(#screenGradient)" />
      <rect x="510" y="60" width="80" height="50" rx="2" fill="white" />
      
      {/* Employee status indicators */}
      <circle cx="530" cy="75" r="4" fill="#22c55e" />
      <circle cx="550" cy="75" r="4" fill="#22c55e" />
      <circle cx="570" cy="75" r="4" fill="#f59e0b" />
      
      <rect x="520" y="85" width="60" height="2" fill="#e5e7eb" />
      <rect x="520" y="85" width="40" height="2" fill="#1ea18c" />
      
      <rect x="520" y="95" width="60" height="2" fill="#e5e7eb" />
      <rect x="520" y="95" width="35" height="2" fill="#714b67" />
      
      {/* HR management icons */}
      <g transform="translate(720, 250)">
        {/* People icon */}
        <circle cx="15" cy="15" r="5" fill="white" opacity="0.9" />
        <circle cx="25" cy="15" r="5" fill="white" opacity="0.9" />
        <path d="M10 25 Q15 20 20 25 Q25 20 30 25 L30 30 L10 30 Z" fill="white" opacity="0.9" />
      </g>
      
      <g transform="translate(770, 250)">
        {/* Clock icon */}
        <circle cx="20" cy="20" r="12" fill="white" opacity="0.9" />
        <line x1="20" y1="12" x2="20" y2="20" stroke="#1ea18c" strokeWidth="2" />
        <line x1="20" y1="20" x2="26" y2="20" stroke="#1ea18c" strokeWidth="2" />
      </g>
      
      <g transform="translate(820, 250)">
        {/* Analytics icon */}
        <rect x="10" y="10" width="20" height="20" fill="white" opacity="0.9" />
        <rect x="12" y="22" width="3" height="6" fill="#1ea18c" />
        <rect x="16" y="18" width="3" height="10" fill="#714b67" />
        <rect x="20" y="20" width="3" height="8" fill="#1ea18c" />
        <rect x="24" y="14" width="3" height="14" fill="#714b67" />
      </g>
      
      <g transform="translate(870, 250)">
        {/* Checklist icon */}
        <rect x="10" y="10" width="16" height="20" fill="white" opacity="0.9" rx="2" />
        <circle cx="14" cy="16" r="2" fill="#22c55e" />
        <line x1="16" y1="16" x2="22" y2="16" stroke="#374151" strokeWidth="1" />
        <circle cx="14" cy="20" r="2" fill="#22c55e" />
        <line x1="16" y1="20" x2="22" y2="20" stroke="#374151" strokeWidth="1" />
        <circle cx="14" cy="24" r="2" fill="#f59e0b" />
        <line x1="16" y1="24" x2="22" y2="24" stroke="#374151" strokeWidth="1" />
      </g>
      
      {/* Floating elements */}
      <circle cx="100" cy="100" r="3" fill="white" opacity="0.4" />
      <circle cx="400" cy="80" r="2" fill="white" opacity="0.6" />
      <circle cx="1100" cy="120" r="4" fill="white" opacity="0.3" />
      <circle cx="1050" cy="300" r="3" fill="white" opacity="0.5" />
      
      {/* People silhouettes */}
      <g transform="translate(50, 320)" opacity="0.6">
        <circle cx="10" cy="8" r="4" fill="white" />
        <ellipse cx="10" cy="20" rx="6" ry="8" fill="white" />
      </g>
      
      <g transform="translate(80, 325)" opacity="0.4">
        <circle cx="8" cy="6" r="3" fill="white" />
        <ellipse cx="8" cy="15" rx="5" ry="6" fill="white" />
      </g>
      
      <g transform="translate(110, 318)" opacity="0.7">
        <circle cx="12" cy="10" r="5" fill="white" />
        <ellipse cx="12" cy="24" rx="7" ry="10" fill="white" />
      </g>
      
      {/* Title area overlay */}
      <rect x="0" y="320" width="1200" height="80" fill="black" opacity="0.3" />
    </svg>
  );
}
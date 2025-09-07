import { SVGProps } from "react";

export function OdooManufacturingBlogBanner(props: SVGProps<SVGSVGElement>) {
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
        <linearGradient id="factoryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
      
      {/* Factory building silhouette */}
      <path
        d="M50 350 L50 280 L120 280 L120 250 L200 250 L200 220 L280 220 L280 190 L360 190 L360 220 L440 220 L440 250 L520 250 L520 280 L590 280 L590 350 Z"
        fill="url(#factoryGradient)"
        opacity="0.9"
      />
      
      {/* Factory chimneys */}
      <rect x="140" y="160" width="25" height="120" fill="url(#factoryGradient)" opacity="0.8" />
      <rect x="300" y="140" width="25" height="140" fill="url(#factoryGradient)" opacity="0.8" />
      <rect x="460" y="170" width="25" height="110" fill="url(#factoryGradient)" opacity="0.8" />
      
      {/* Smoke from chimneys */}
      <ellipse cx="152" cy="155" rx="8" ry="4" fill="white" opacity="0.6" />
      <ellipse cx="148" cy="145" rx="12" ry="6" fill="white" opacity="0.4" />
      <ellipse cx="155" cy="135" rx="10" ry="5" fill="white" opacity="0.3" />
      
      <ellipse cx="312" cy="135" rx="8" ry="4" fill="white" opacity="0.6" />
      <ellipse cx="308" cy="125" rx="12" ry="6" fill="white" opacity="0.4" />
      <ellipse cx="315" cy="115" rx="10" ry="5" fill="white" opacity="0.3" />
      
      {/* Central manufacturing screens */}
      <rect x="650" y="80" width="200" height="130" rx="8" fill="url(#screenGradient)" />
      <rect x="665" y="95" width="170" height="100" rx="4" fill="#1ea18c" />
      
      {/* Screen content - manufacturing dashboard */}
      <rect x="675" y="105" width="150" height="80" fill="white" opacity="0.9" />
      
      {/* Dashboard elements */}
      <rect x="685" y="115" width="40" height="6" fill="#1ea18c" />
      <rect x="685" y="125" width="60" height="4" fill="#374151" opacity="0.6" />
      <rect x="685" y="132" width="35" height="4" fill="#374151" opacity="0.6" />
      
      <rect x="685" y="145" width="40" height="6" fill="#714b67" />
      <rect x="685" y="155" width="55" height="4" fill="#374151" opacity="0.6" />
      <rect x="685" y="162" width="30" height="4" fill="#374151" opacity="0.6" />
      
      {/* Charts */}
      <rect x="735" y="115" width="80" height="25" fill="#f3f4f6" />
      <path d="M740 135 L750 125 L760 130 L770 120 L780 125 L790 115 L800 120 L810 130" 
            stroke="#1ea18c" strokeWidth="2" fill="none" />
            
      <rect x="735" y="145" width="80" height="25" fill="#f3f4f6" />
      <rect x="740" y="160" width="8" height="8" fill="#1ea18c" />
      <rect x="752" y="155" width="8" height="13" fill="#714b67" />
      <rect x="764" y="150" width="8" height="18" fill="#1ea18c" />
      <rect x="776" y="158" width="8" height="10" fill="#714b67" />
      <rect x="788" y="152" width="8" height="16" fill="#1ea18c" />
      <rect x="800" y="157" width="8" height="11" fill="#714b67" />
      
      {/* Side screens */}
      <rect x="880" y="120" width="120" height="80" rx="6" fill="url(#screenGradient)" />
      <rect x="890" y="130" width="100" height="60" rx="3" fill="white" />
      
      {/* Work center indicators */}
      <circle cx="910" cy="150" r="8" fill="#22c55e" />
      <circle cx="930" cy="150" r="8" fill="#ef4444" />
      <circle cx="950" cy="150" r="8" fill="#f59e0b" />
      <circle cx="970" cy="150" r="8" fill="#22c55e" />
      
      {/* Progress bars */}
      <rect x="900" y="165" width="80" height="4" fill="#e5e7eb" rx="2" />
      <rect x="900" y="165" width="60" height="4" fill="#1ea18c" rx="2" />
      
      <rect x="900" y="175" width="80" height="4" fill="#e5e7eb" rx="2" />
      <rect x="900" y="175" width="45" height="4" fill="#714b67" rx="2" />
      
      {/* Manufacturing icons */}
      <g transform="translate(720, 250)">
        {/* Gear icon */}
        <circle cx="20" cy="20" r="12" fill="white" opacity="0.9" />
        <circle cx="20" cy="20" r="6" fill="#1ea18c" />
        <rect x="18" y="8" width="4" height="24" fill="white" opacity="0.9" />
        <rect x="8" y="18" width="24" height="4" fill="white" opacity="0.9" />
      </g>
      
      <g transform="translate(770, 250)">
        {/* Factory icon */}
        <rect x="10" y="15" width="20" height="15" fill="white" opacity="0.9" />
        <polygon points="10,15 20,5 30,15" fill="white" opacity="0.9" />
        <rect x="17" y="20" width="6" height="10" fill="#1ea18c" />
        <rect x="12" y="18" width="3" height="3" fill="#1ea18c" />
        <rect x="25" y="18" width="3" height="3" fill="#1ea18c" />
      </g>
      
      <g transform="translate(820, 250)">
        {/* Chart icon */}
        <rect x="10" y="10" width="20" height="20" fill="white" opacity="0.9" />
        <rect x="12" y="20" width="3" height="8" fill="#1ea18c" />
        <rect x="16" y="15" width="3" height="13" fill="#714b67" />
        <rect x="20" y="18" width="3" height="10" fill="#1ea18c" />
        <rect x="24" y="12" width="3" height="16" fill="#714b67" />
      </g>
      
      {/* Floating elements */}
      <circle cx="100" cy="100" r="3" fill="white" opacity="0.4" />
      <circle cx="500" cy="80" r="2" fill="white" opacity="0.6" />
      <circle cx="1100" cy="120" r="4" fill="white" opacity="0.3" />
      <circle cx="1050" cy="300" r="3" fill="white" opacity="0.5" />
      
      {/* Title area overlay */}
      <rect x="0" y="320" width="1200" height="80" fill="black" opacity="0.3" />
    </svg>
  );
}
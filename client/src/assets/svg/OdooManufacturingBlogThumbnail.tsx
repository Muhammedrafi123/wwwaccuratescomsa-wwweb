import { SVGProps } from "react";

export function OdooManufacturingBlogThumbnail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 300"
      fill="none"
      {...props}
    >
      {/* Background gradient */}
      <defs>
        <linearGradient id="thumbBackgroundGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1ea18c" />
          <stop offset="100%" stopColor="#714b67" />
        </linearGradient>
        <linearGradient id="thumbScreenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#374151" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="url(#thumbBackgroundGradient)" />
      
      {/* Central monitor/screen */}
      <rect x="100" y="80" width="200" height="140" rx="12" fill="url(#thumbScreenGradient)" />
      <rect x="115" y="95" width="170" height="110" rx="6" fill="white" />
      
      {/* Dashboard content */}
      <rect x="125" y="110" width="150" height="80" fill="#f8fafc" />
      
      {/* Manufacturing dashboard elements */}
      <rect x="135" y="120" width="60" height="8" fill="#1ea18c" />
      <rect x="135" y="135" width="40" height="6" fill="#374151" opacity="0.6" />
      <rect x="135" y="145" width="50" height="6" fill="#374151" opacity="0.6" />
      
      {/* Charts area */}
      <rect x="210" y="120" width="55" height="35" fill="#e5e7eb" />
      
      {/* Line chart */}
      <path d="M215 145 L225 135 L235 140 L245 130 L255 135 L265 125" 
            stroke="#1ea18c" strokeWidth="2" fill="none" />
            
      {/* Bar chart */}
      <rect x="215" y="165" width="6" height="15" fill="#1ea18c" />
      <rect x="225" y="160" width="6" height="20" fill="#714b67" />
      <rect x="235" y="155" width="6" height="25" fill="#1ea18c" />
      <rect x="245" y="170" width="6" height="10" fill="#714b67" />
      <rect x="255" y="150" width="6" height="30" fill="#1ea18c" />
      
      {/* Status indicators */}
      <circle cx="140" cy="170" r="4" fill="#22c55e" />
      <circle cx="155" cy="170" r="4" fill="#ef4444" />
      <circle cx="170" cy="170" r="4" fill="#f59e0b" />
      <circle cx="185" cy="170" r="4" fill="#22c55e" />
      
      {/* Factory elements around the screen */}
      <g transform="translate(50, 40)">
        {/* Small factory building */}
        <rect x="0" y="20" width="30" height="20" fill="white" opacity="0.8" />
        <polygon points="0,20 15,10 30,20" fill="white" opacity="0.8" />
        <rect x="12" y="25" width="6" height="15" fill="#1ea18c" />
        <rect x="5" y="22" width="3" height="3" fill="#1ea18c" />
        <rect x="22" y="22" width="3" height="3" fill="#1ea18c" />
        
        {/* Chimney */}
        <rect x="20" y="5" width="4" height="15" fill="white" opacity="0.8" />
        <ellipse cx="22" cy="3" rx="3" ry="2" fill="white" opacity="0.4" />
      </g>
      
      <g transform="translate(320, 40)">
        {/* Another factory building */}
        <rect x="0" y="20" width="30" height="20" fill="white" opacity="0.8" />
        <polygon points="0,20 15,10 30,20" fill="white" opacity="0.8" />
        <rect x="12" y="25" width="6" height="15" fill="#714b67" />
        <rect x="5" y="22" width="3" height="3" fill="#714b67" />
        <rect x="22" y="22" width="3" height="3" fill="#714b67" />
        
        {/* Chimney */}
        <rect x="20" y="5" width="4" height="15" fill="white" opacity="0.8" />
        <ellipse cx="22" cy="3" rx="3" ry="2" fill="white" opacity="0.4" />
      </g>
      
      {/* Bottom manufacturing icons */}
      <g transform="translate(50, 240)">
        {/* Gear icon */}
        <circle cx="15" cy="15" r="10" fill="white" opacity="0.9" />
        <circle cx="15" cy="15" r="5" fill="#1ea18c" />
        <rect x="13" y="5" width="4" height="20" fill="white" opacity="0.7" />
        <rect x="5" y="13" width="20" height="4" fill="white" opacity="0.7" />
      </g>
      
      <g transform="translate(175, 240)">
        {/* Production icon */}
        <rect x="5" y="10" width="20" height="15" fill="white" opacity="0.9" />
        <rect x="10" y="15" width="10" height="10" fill="#714b67" />
        <rect x="7" y="12" width="3" height="3" fill="#1ea18c" />
        <rect x="20" y="12" width="3" height="3" fill="#1ea18c" />
      </g>
      
      <g transform="translate(300, 240)">
        {/* Analytics icon */}
        <rect x="5" y="5" width="20" height="20" fill="white" opacity="0.9" />
        <rect x="7" y="15" width="3" height="8" fill="#1ea18c" />
        <rect x="11" y="12" width="3" height="11" fill="#714b67" />
        <rect x="15" y="10" width="3" height="13" fill="#1ea18c" />
        <rect x="19" y="8" width="3" height="15" fill="#714b67" />
      </g>
      
      {/* Floating dots for visual interest */}
      <circle cx="80" cy="70" r="2" fill="white" opacity="0.4" />
      <circle cx="320" cy="90" r="3" fill="white" opacity="0.3" />
      <circle cx="350" cy="180" r="2" fill="white" opacity="0.5" />
      <circle cx="30" cy="180" r="2" fill="white" opacity="0.4" />
      
      {/* Manufacturing badge */}
      <rect x="320" y="20" width="60" height="20" rx="10" fill="white" opacity="0.9" />
      <text x="350" y="32" textAnchor="middle" fill="#1ea18c" fontSize="10" fontWeight="bold">MFG</text>
    </svg>
  );
}
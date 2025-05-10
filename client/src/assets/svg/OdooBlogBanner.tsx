import { SVGProps } from "react";

export default function OdooBlogBanner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooBlogBannerTitle"
      {...props}
    >
      <title id="odooBlogBannerTitle">Odoo ERP Implementation in Saudi Arabia - Blog Banner with ERP Dashboard Visualization</title>
      {/* Background */}
      <rect width="1200" height="320" fill="url(#banner-gradient)" />
      
      {/* Background Pattern */}
      <path
        d="M0 0L1200 0L1200 320L0 320L0 0Z"
        fill="url(#grid-pattern)"
        fillOpacity="0.3"
      />
      
      {/* Abstract Shapes */}
      <circle cx="1000" cy="80" r="120" fill="#1ea18c" fillOpacity="0.1" />
      <circle cx="1050" cy="250" r="80" fill="#714B67" fillOpacity="0.1" />
      <circle cx="200" cy="250" r="100" fill="#1ea18c" fillOpacity="0.1" />
      <circle cx="150" cy="50" r="70" fill="#714B67" fillOpacity="0.1" />
      
      {/* Title */}
      <text x="600" y="90" fontFamily="sans-serif" fontSize="46" fontWeight="bold" fill="white" textAnchor="middle">
        Odoo ERP Implementation
      </text>
      <text x="600" y="150" fontFamily="sans-serif" fontSize="32" fill="white" textAnchor="middle">
        in Saudi Arabia
      </text>
      
      {/* Decorative Elements */}
      <rect x="450" y="170" width="300" height="4" rx="2" fill="white" />
      
      {/* Small Decorative Circles */}
      <circle cx="380" cy="170" r="6" fill="#1ea18c" />
      <circle cx="820" cy="170" r="6" fill="#1ea18c" />
      
      {/* ERP Dashboard Visualization */}
      <g transform="translate(350, 185)">
        {/* Main Dashboard */}
        <rect x="0" y="0" width="500" height="120" rx="8" fill="white" fillOpacity="0.95" />
        
        {/* Dashboard Header */}
        <rect x="0" y="0" width="500" height="25" rx="8" fill="#714B67" />
        <rect x="10" y="8" width="80" height="8" rx="2" fill="white" fillOpacity="0.7" />
        <circle cx="480" cy="12" r="4" fill="white" fillOpacity="0.7" />
        <circle cx="465" cy="12" r="4" fill="white" fillOpacity="0.7" />
        <circle cx="450" cy="12" r="4" fill="white" fillOpacity="0.7" />
        
        {/* Dashboard Content Area */}
        <g>
          {/* Left Panel */}
          <rect x="10" y="35" width="160" height="75" rx="4" fill="#f5f5f5" />
          
          {/* Chart in Left Panel */}
          <rect x="20" y="45" width="140" height="55" rx="4" fill="#1ea18c" fillOpacity="0.1" />
          <path d="M20 85 L50 60 L80 75 L110 45 L140 100" stroke="#1ea18c" strokeWidth="2" fill="none" />
          <circle cx="50" cy="60" r="3" fill="#1ea18c" />
          <circle cx="80" cy="75" r="3" fill="#1ea18c" />
          <circle cx="110" cy="45" r="3" fill="#1ea18c" />
          
          {/* Middle Panel */}
          <rect x="180" y="35" width="140" height="75" rx="4" fill="#f5f5f5" />
          
          {/* Data Table in Middle Panel */}
          <rect x="190" y="45" width="120" height="10" rx="2" fill="#714B67" fillOpacity="0.2" />
          <rect x="190" y="60" width="120" height="10" rx="2" fill="#714B67" fillOpacity="0.1" />
          <rect x="190" y="75" width="120" height="10" rx="2" fill="#714B67" fillOpacity="0.1" />
          <rect x="190" y="90" width="120" height="10" rx="2" fill="#714B67" fillOpacity="0.1" />
          
          {/* Right Panel */}
          <rect x="330" y="35" width="160" height="75" rx="4" fill="#f5f5f5" />
          
          {/* Pie Chart in Right Panel */}
          <circle cx="395" cy="70" r="25" fill="#714B67" fillOpacity="0.1" />
          <path d="M395 70 L395 45 A25 25 0 0 1 417 82 Z" fill="#1ea18c" fillOpacity="0.8" />
          <path d="M395 70 L417 82 A25 25 0 0 1 380 92 Z" fill="#714B67" fillOpacity="0.8" />
          <path d="M395 70 L380 92 A25 25 0 0 1 372 57 Z" fill="#47B99E" fillOpacity="0.8" />
          <path d="M395 70 L372 57 A25 25 0 0 1 395 45 Z" fill="#A384A6" fillOpacity="0.8" />
          
          {/* Stats Legend for Pie Chart */}
          <rect x="430" y="50" width="50" height="6" rx="1" fill="#1ea18c" />
          <rect x="430" y="62" width="50" height="6" rx="1" fill="#714B67" />
          <rect x="430" y="74" width="50" height="6" rx="1" fill="#47B99E" />
          <rect x="430" y="86" width="30" height="6" rx="1" fill="#A384A6" />
        </g>
      </g>
      
      {/* Odoo Logo */}
      <circle cx="600" cy="290" r="18" fill="white" fillOpacity="0.9" />
      <circle cx="600" cy="290" r="14" fill="#714B67" />
      <circle cx="600" cy="290" r="7" fill="white" fillOpacity="0.5" />
      
      {/* Module Icons */}
      <g transform="translate(180, 210)">
        <rect x="0" y="0" width="40" height="40" rx="8" fill="#1ea18c" fillOpacity="0.9" />
        <rect x="8" y="12" width="24" height="4" rx="1" fill="white" />
        <rect x="8" y="20" width="24" height="4" rx="1" fill="white" />
        <rect x="8" y="28" width="16" height="4" rx="1" fill="white" />
      </g>
      
      <g transform="translate(240, 210)">
        <rect x="0" y="0" width="40" height="40" rx="8" fill="#714B67" fillOpacity="0.9" />
        <circle cx="20" cy="16" r="6" fill="white" />
        <rect x="12" y="26" width="16" height="2" rx="1" fill="white" />
        <rect x="8" y="32" width="24" height="2" rx="1" fill="white" />
      </g>
      
      <g transform="translate(180, 260)">
        <rect x="0" y="0" width="40" height="40" rx="8" fill="#47B99E" fillOpacity="0.9" />
        <path d="M12 12 L28 12 L28 28 L12 28 Z" stroke="white" strokeWidth="2" fill="none" />
        <path d="M12 16 L28 16" stroke="white" strokeWidth="1" />
        <path d="M16 12 L16 28" stroke="white" strokeWidth="1" />
      </g>
      
      <g transform="translate(240, 260)">
        <rect x="0" y="0" width="40" height="40" rx="8" fill="#A384A6" fillOpacity="0.9" />
        <path d="M12 20 L20 12 L28 20 L20 28 Z" stroke="white" strokeWidth="2" fill="none" />
      </g>
      
      {/* Connecting Lines */}
      <path d="M300 230 L350 230" stroke="#1ea18c" strokeWidth="1" strokeDasharray="4 2" />
      <path d="M220 260 L350 260" stroke="#714B67" strokeWidth="1" strokeDasharray="4 2" />
      
      {/* Gradients and Patterns Definitions */}
      <defs>
        <linearGradient id="banner-gradient" x1="0" y1="0" x2="1200" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1ea18c" />
          <stop offset="1" stopColor="#714B67" />
        </linearGradient>
        
        <pattern id="grid-pattern" patternUnits="userSpaceOnUse" width="30" height="30" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="30" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
          <line x1="0" y1="0" x2="30" y2="0" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
        </pattern>
      </defs>
    </svg>
  );
}
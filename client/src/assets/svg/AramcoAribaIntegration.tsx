import React from 'react';

interface AramcoAribaIntegrationProps {
  className?: string;
}

const AramcoAribaIntegration: React.FC<AramcoAribaIntegrationProps> = ({ className = "w-full h-auto" }) => {
  return (
    <svg 
      viewBox="0 0 300 250" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background with gradient */}
      <defs>
        <linearGradient id="aribaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#eff6ff"/>
          <stop offset="100%" stopColor="#f0f9ff"/>
        </linearGradient>
      </defs>
      <rect width="300" height="250" fill="url(#aribaGradient)" rx="15"/>
      
      {/* Odoo Building (Left) */}
      <g transform="translate(40, 80)">
        {/* Building base */}
        <rect x="0" y="40" width="60" height="80" rx="4" fill="#714B67"/>
        <rect x="5" y="45" width="50" height="70" rx="2" fill="#8b5a7f"/>
        
        {/* Windows */}
        <rect x="10" y="55" width="8" height="8" fill="white"/>
        <rect x="22" y="55" width="8" height="8" fill="white"/>
        <rect x="34" y="55" width="8" height="8" fill="white"/>
        <rect x="46" y="55" width="8" height="8" fill="white"/>
        
        <rect x="10" y="70" width="8" height="8" fill="white"/>
        <rect x="22" y="70" width="8" height="8" fill="white"/>
        <rect x="34" y="70" width="8" height="8" fill="white"/>
        <rect x="46" y="70" width="8" height="8" fill="white"/>
        
        <rect x="10" y="85" width="8" height="8" fill="white"/>
        <rect x="22" y="85" width="8" height="8" fill="white"/>
        <rect x="34" y="85" width="8" height="8" fill="white"/>
        <rect x="46" y="85" width="8" height="8" fill="white"/>
        
        {/* Door */}
        <rect x="25" y="100" width="10" height="20" fill="white"/>
        
        {/* Odoo sign */}
        <rect x="10" y="25" width="40" height="20" rx="2" fill="white"/>
        <text x="30" y="38" textAnchor="middle" fill="#714B67" fontSize="12" fontWeight="bold">Odoo</text>
      </g>
      
      {/* Aramco Building (Right) */}
      <g transform="translate(200, 80)">
        {/* Building base */}
        <rect x="0" y="40" width="60" height="80" rx="4" fill="#1e40af"/>
        <rect x="5" y="45" width="50" height="70" rx="2" fill="#3b82f6"/>
        
        {/* Windows */}
        <rect x="10" y="55" width="8" height="8" fill="white"/>
        <rect x="22" y="55" width="8" height="8" fill="white"/>
        <rect x="34" y="55" width="8" height="8" fill="white"/>
        <rect x="46" y="55" width="8" height="8" fill="white"/>
        
        <rect x="10" y="70" width="8" height="8" fill="white"/>
        <rect x="22" y="70" width="8" height="8" fill="white"/>
        <rect x="34" y="70" width="8" height="8" fill="white"/>
        <rect x="46" y="70" width="8" height="8" fill="white"/>
        
        <rect x="10" y="85" width="8" height="8" fill="white"/>
        <rect x="22" y="85" width="8" height="8" fill="white"/>
        <rect x="34" y="85" width="8" height="8" fill="white"/>
        <rect x="46" y="85" width="8" height="8" fill="white"/>
        
        {/* Door */}
        <rect x="25" y="100" width="10" height="20" fill="white"/>
        
        {/* Aramco sign */}
        <rect x="5" y="25" width="50" height="20" rx="2" fill="white"/>
        <text x="30" y="32" textAnchor="middle" fill="#1e40af" fontSize="8" fontWeight="bold">Saudi Aramco</text>
        <text x="30" y="42" textAnchor="middle" fill="#1e40af" fontSize="8">Ariba Portal</text>
      </g>
      
      {/* Connection Bridge */}
      <g transform="translate(100, 140)">
        {/* Bridge */}
        <rect x="0" y="0" width="100" height="8" fill="#10b981"/>
        <rect x="0" y="-2" width="100" height="4" fill="#059669"/>
        
        {/* Support pillars */}
        <rect x="20" y="8" width="4" height="20" fill="#059669"/>
        <rect x="76" y="8" width="4" height="20" fill="#059669"/>
        
        {/* Data flow arrows */}
        <path d="M20 -15 L80 -15" stroke="#10b981" strokeWidth="3" fill="none" markerEnd="url(#arrow-right)"/>
        <path d="M80 20 L20 20" stroke="#10b981" strokeWidth="3" fill="none" markerEnd="url(#arrow-left)"/>
        
        {/* Integration symbol */}
        <circle cx="50" cy="4" r="8" fill="#8b5cf6"/>
        <path d="M46 4 L50 8 L54 4 M46 4 L50 0 L54 4" stroke="white" strokeWidth="2" fill="none"/>
      </g>
      
      {/* Title */}
      <text x="150" y="30" textAnchor="middle" fill="#1e293b" fontSize="16" fontWeight="bold">Aramco Integration</text>
      <text x="150" y="50" textAnchor="middle" fill="#64748b" fontSize="12">Odoo ↔ Ariba Portal</text>
      
      {/* Simple labels */}
      <text x="150" y="230" textAnchor="middle" fill="#1e40af" fontSize="14" fontWeight="bold">Seamless Data Exchange</text>
      
      {/* Arrow markers */}
      <defs>
        <marker id="arrow-right" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#10b981"/>
        </marker>
        <marker id="arrow-left" markerWidth="10" markerHeight="7" refX="1" refY="3.5" orient="auto">
          <polygon points="10 0, 0 3.5, 10 7" fill="#10b981"/>
        </marker>
      </defs>
    </svg>
  );
};

export default AramcoAribaIntegration;
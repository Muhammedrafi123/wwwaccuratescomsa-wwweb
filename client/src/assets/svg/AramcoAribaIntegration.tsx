import React from 'react';

interface AramcoAribaIntegrationProps {
  className?: string;
}

const AramcoAribaIntegration: React.FC<AramcoAribaIntegrationProps> = ({ className = "w-full h-auto" }) => {
  return (
    <svg 
      viewBox="0 0 400 300" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background */}
      <rect width="400" height="300" fill="#f8fafc"/>
      
      {/* Odoo System - Left Side */}
      <g transform="translate(40, 80)">
        {/* Odoo Container */}
        <rect x="0" y="0" width="120" height="120" rx="8" fill="#714B67" stroke="#5a3a52" strokeWidth="2"/>
        <text x="60" y="25" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Odoo ERP</text>
        
        {/* Modules inside Odoo */}
        <rect x="10" y="35" width="40" height="25" rx="3" fill="white" opacity="0.9"/>
        <text x="30" y="50" textAnchor="middle" fill="#714B67" fontSize="8">Purchase</text>
        
        <rect x="70" y="35" width="40" height="25" rx="3" fill="white" opacity="0.9"/>
        <text x="90" y="50" textAnchor="middle" fill="#714B67" fontSize="8">Inventory</text>
        
        <rect x="10" y="70" width="40" height="25" rx="3" fill="white" opacity="0.9"/>
        <text x="30" y="85" textAnchor="middle" fill="#714B67" fontSize="8">Suppliers</text>
        
        <rect x="70" y="70" width="40" height="25" rx="3" fill="white" opacity="0.9"/>
        <text x="90" y="85" textAnchor="middle" fill="#714B67" fontSize="8">Orders</text>
      </g>
      
      {/* Aramco Ariba System - Right Side */}
      <g transform="translate(240, 80)">
        {/* Aramco Container */}
        <rect x="0" y="0" width="120" height="120" rx="8" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2"/>
        <text x="60" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Saudi Aramco</text>
        <text x="60" y="35" textAnchor="middle" fill="white" fontSize="10">Ariba Portal</text>
        
        {/* Features inside Aramco */}
        <rect x="10" y="45" width="40" height="20" rx="3" fill="white" opacity="0.9"/>
        <text x="30" y="58" textAnchor="middle" fill="#1e40af" fontSize="7">RFQ</text>
        
        <rect x="70" y="45" width="40" height="20" rx="3" fill="white" opacity="0.9"/>
        <text x="90" y="58" textAnchor="middle" fill="#1e40af" fontSize="7">Contracts</text>
        
        <rect x="10" y="75" width="40" height="20" rx="3" fill="white" opacity="0.9"/>
        <text x="30" y="88" textAnchor="middle" fill="#1e40af" fontSize="7">PO</text>
        
        <rect x="70" y="75" width="40" height="20" rx="3" fill="white" opacity="0.9"/>
        <text x="90" y="88" textAnchor="middle" fill="#1e40af" fontSize="7">Invoices</text>
      </g>
      
      {/* Integration Arrows and Data Flow */}
      <g>
        {/* Bidirectional arrows */}
        <path d="M170 120 L220 120" stroke="#10b981" strokeWidth="3" fill="none" markerEnd="url(#arrowhead-right)"/>
        <path d="M220 160 L170 160" stroke="#10b981" strokeWidth="3" fill="none" markerEnd="url(#arrowhead-left)"/>
        
        {/* Data labels */}
        <rect x="175" y="100" width="50" height="15" rx="7" fill="#10b981"/>
        <text x="200" y="111" textAnchor="middle" fill="white" fontSize="8">Data Sync</text>
        
        <rect x="175" y="170" width="50" height="15" rx="7" fill="#10b981"/>
        <text x="200" y="181" textAnchor="middle" fill="white" fontSize="8">Auto Update</text>
      </g>
      
      {/* Integration Hub in Center */}
      <g transform="translate(180, 130)">
        <circle cx="20" cy="10" r="15" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="2"/>
        <text x="20" y="16" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">API</text>
      </g>
      
      {/* Benefits Section */}
      <g transform="translate(80, 230)">
        <rect x="0" y="0" width="240" height="50" rx="5" fill="#f1f5f9" stroke="#e2e8f0"/>
        <text x="120" y="15" textAnchor="middle" fill="#1e293b" fontSize="10" fontWeight="bold">Integration Benefits</text>
        <text x="60" y="30" textAnchor="middle" fill="#475569" fontSize="8">Automated PO</text>
        <text x="120" y="30" textAnchor="middle" fill="#475569" fontSize="8">Real-time Sync</text>
        <text x="180" y="30" textAnchor="middle" fill="#475569" fontSize="8">Compliance</text>
        <text x="60" y="42" textAnchor="middle" fill="#475569" fontSize="8">Processing</text>
        <text x="120" y="42" textAnchor="middle" fill="#475569" fontSize="8">Data Exchange</text>
        <text x="180" y="42" textAnchor="middle" fill="#475569" fontSize="8">Management</text>
      </g>
      
      {/* Title */}
      <text x="200" y="30" textAnchor="middle" fill="#1e293b" fontSize="16" fontWeight="bold">Odoo ↔ Aramco Ariba Integration</text>
      <text x="200" y="50" textAnchor="middle" fill="#64748b" fontSize="12">Seamless Procurement Portal Connection</text>
      
      {/* Arrow markers */}
      <defs>
        <marker id="arrowhead-right" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#10b981"/>
        </marker>
        <marker id="arrowhead-left" markerWidth="10" markerHeight="7" refX="1" refY="3.5" orient="auto">
          <polygon points="10 0, 0 3.5, 10 7" fill="#10b981"/>
        </marker>
      </defs>
    </svg>
  );
};

export default AramcoAribaIntegration;
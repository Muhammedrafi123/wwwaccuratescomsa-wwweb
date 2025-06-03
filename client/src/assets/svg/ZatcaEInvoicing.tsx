import React from 'react';

interface ZatcaEInvoicingProps {
  className?: string;
}

const ZatcaEInvoicing: React.FC<ZatcaEInvoicingProps> = ({ className = "w-full h-auto" }) => {
  return (
    <svg 
      viewBox="0 0 400 300" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background */}
      <rect width="400" height="300" fill="#f8fafc"/>
      
      {/* Title */}
      <text x="200" y="25" textAnchor="middle" fill="#1e293b" fontSize="16" fontWeight="bold">ZATCA E-Invoicing Compliance</text>
      <text x="200" y="45" textAnchor="middle" fill="#64748b" fontSize="12">Phase 1 & 2 Certified Solution</text>
      
      {/* Odoo System - Left Side */}
      <g transform="translate(30, 70)">
        {/* Odoo Container */}
        <rect x="0" y="0" width="110" height="140" rx="8" fill="#714B67" stroke="#5a3a52" strokeWidth="2"/>
        <text x="55" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Odoo ERP</text>
        <text x="55" y="35" textAnchor="middle" fill="white" fontSize="10">Invoicing System</text>
        
        {/* Invoice Components */}
        <rect x="10" y="45" width="90" height="20" rx="3" fill="white" opacity="0.9"/>
        <text x="55" y="58" textAnchor="middle" fill="#714B67" fontSize="9">Invoice Generation</text>
        
        <rect x="10" y="70" width="90" height="20" rx="3" fill="white" opacity="0.9"/>
        <text x="55" y="83" textAnchor="middle" fill="#714B67" fontSize="9">XML Formatting</text>
        
        <rect x="10" y="95" width="90" height="20" rx="3" fill="white" opacity="0.9"/>
        <text x="55" y="108" textAnchor="middle" fill="#714B67" fontSize="9">Digital Signature</text>
        
        <rect x="10" y="120" width="90" height="15" rx="3" fill="#10b981" opacity="0.9"/>
        <text x="55" y="130" textAnchor="middle" fill="white" fontSize="8">QR Code Gen.</text>
      </g>
      
      {/* ZATCA Portal - Right Side */}
      <g transform="translate(260, 70)">
        {/* ZATCA Container */}
        <rect x="0" y="0" width="110" height="140" rx="8" fill="#059669" stroke="#047857" strokeWidth="2"/>
        <text x="55" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">ZATCA Portal</text>
        <text x="55" y="35" textAnchor="middle" fill="white" fontSize="10">Government Gateway</text>
        
        {/* ZATCA Features */}
        <rect x="10" y="45" width="90" height="18" rx="3" fill="white" opacity="0.9"/>
        <text x="55" y="57" textAnchor="middle" fill="#059669" fontSize="8">Invoice Validation</text>
        
        <rect x="10" y="68" width="90" height="18" rx="3" fill="white" opacity="0.9"/>
        <text x="55" y="80" textAnchor="middle" fill="#059669" fontSize="8">Compliance Check</text>
        
        <rect x="10" y="91" width="90" height="18" rx="3" fill="white" opacity="0.9"/>
        <text x="55" y="103" textAnchor="middle" fill="#059669" fontSize="8">Tax Verification</text>
        
        <rect x="10" y="114" width="90" height="18" rx="3" fill="white" opacity="0.9"/>
        <text x="55" y="126" textAnchor="middle" fill="#059669" fontSize="8">Approval Status</text>
      </g>
      
      {/* Integration Flow */}
      <g>
        {/* Arrow to ZATCA */}
        <path d="M150 140 L250 140" stroke="#f59e0b" strokeWidth="4" fill="none" markerEnd="url(#arrow-zatca)"/>
        <rect x="175" y="125" width="50" height="12" rx="6" fill="#f59e0b"/>
        <text x="200" y="133" textAnchor="middle" fill="white" fontSize="8">Submit</text>
        
        {/* Return arrow */}
        <path d="M250 160 L150 160" stroke="#10b981" strokeWidth="3" fill="none" markerEnd="url(#arrow-return)"/>
        <rect x="175" y="167" width="50" height="12" rx="6" fill="#10b981"/>
        <text x="200" y="175" textAnchor="middle" fill="white" fontSize="8">Approved</text>
      </g>
      
      {/* Invoice Preview */}
      <g transform="translate(155, 75)">
        <rect x="0" y="0" width="90" height="110" rx="5" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
        <text x="45" y="15" textAnchor="middle" fill="#374151" fontSize="10" fontWeight="bold">E-Invoice</text>
        
        {/* Invoice lines */}
        <line x1="10" y1="25" x2="80" y2="25" stroke="#d1d5db" strokeWidth="1"/>
        <line x1="10" y1="35" x2="80" y2="35" stroke="#d1d5db" strokeWidth="1"/>
        <line x1="10" y1="45" x2="80" y2="45" stroke="#d1d5db" strokeWidth="1"/>
        
        {/* QR Code representation */}
        <rect x="35" y="55" width="20" height="20" fill="#000000"/>
        <rect x="37" y="57" width="2" height="2" fill="white"/>
        <rect x="41" y="57" width="2" height="2" fill="white"/>
        <rect x="45" y="57" width="2" height="2" fill="white"/>
        <rect x="49" y="57" width="2" height="2" fill="white"/>
        <rect x="37" y="61" width="2" height="2" fill="white"/>
        <rect x="45" y="61" width="2" height="2" fill="white"/>
        <rect x="37" y="65" width="2" height="2" fill="white"/>
        <rect x="41" y="65" width="2" height="2" fill="white"/>
        <rect x="49" y="65" width="2" height="2" fill="white"/>
        <rect x="37" y="69" width="2" height="2" fill="white"/>
        <rect x="45" y="69" width="2" height="2" fill="white"/>
        <rect x="49" y="69" width="2" height="2" fill="white"/>
        
        <text x="45" y="85" textAnchor="middle" fill="#6b7280" fontSize="8">QR Code</text>
        <text x="45" y="95" textAnchor="middle" fill="#6b7280" fontSize="7">XML Format</text>
        <text x="45" y="105" textAnchor="middle" fill="#059669" fontSize="7">✓ Compliant</text>
      </g>
      
      {/* Features Section */}
      <g transform="translate(50, 230)">
        <rect x="0" y="0" width="300" height="50" rx="5" fill="#f1f5f9" stroke="#e2e8f0"/>
        <text x="150" y="15" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="bold">ZATCA Compliance Features</text>
        
        <text x="75" y="30" textAnchor="middle" fill="#475569" fontSize="9">PDF-A3 Format</text>
        <text x="150" y="30" textAnchor="middle" fill="#475569" fontSize="9">XML Structure</text>
        <text x="225" y="30" textAnchor="middle" fill="#475569" fontSize="9">Digital Signatures</text>
        
        <text x="75" y="42" textAnchor="middle" fill="#475569" fontSize="9">QR Generation</text>
        <text x="150" y="42" textAnchor="middle" fill="#475569" fontSize="9">Phase 1 & 2</text>
        <text x="225" y="42" textAnchor="middle" fill="#475569" fontSize="9">Auto Validation</text>
      </g>
      
      {/* Arrow markers */}
      <defs>
        <marker id="arrow-zatca" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b"/>
        </marker>
        <marker id="arrow-return" markerWidth="10" markerHeight="7" refX="1" refY="3.5" orient="auto">
          <polygon points="10 0, 0 3.5, 10 7" fill="#10b981"/>
        </marker>
      </defs>
    </svg>
  );
};

export default ZatcaEInvoicing;
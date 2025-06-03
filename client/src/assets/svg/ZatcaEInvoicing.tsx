import React from 'react';

interface ZatcaEInvoicingProps {
  className?: string;
}

const ZatcaEInvoicing: React.FC<ZatcaEInvoicingProps> = ({ className = "w-full h-auto" }) => {
  return (
    <svg 
      viewBox="0 0 300 250" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background with gradient */}
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff"/>
          <stop offset="100%" stopColor="#ecfdf5"/>
        </linearGradient>
      </defs>
      <rect width="300" height="250" fill="url(#bgGradient)" rx="15"/>
      
      {/* Main Invoice Document */}
      <g transform="translate(75, 40)">
        {/* Invoice paper */}
        <rect x="0" y="0" width="150" height="180" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
        
        {/* Header */}
        <rect x="10" y="10" width="130" height="25" rx="4" fill="#059669"/>
        <text x="75" y="26" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">ZATCA Invoice</text>
        
        {/* Invoice lines */}
        <line x1="15" y1="50" x2="135" y2="50" stroke="#d1d5db" strokeWidth="2"/>
        <line x1="15" y1="65" x2="135" y2="65" stroke="#d1d5db" strokeWidth="2"/>
        <line x1="15" y1="80" x2="135" y2="80" stroke="#d1d5db" strokeWidth="2"/>
        <line x1="15" y1="95" x2="135" y2="95" stroke="#d1d5db" strokeWidth="2"/>
        
        {/* QR Code - larger and more prominent */}
        <rect x="50" y="110" width="50" height="50" fill="#000000" rx="4"/>
        <rect x="55" y="115" width="5" height="5" fill="white"/>
        <rect x="65" y="115" width="5" height="5" fill="white"/>
        <rect x="75" y="115" width="5" height="5" fill="white"/>
        <rect x="85" y="115" width="5" height="5" fill="white"/>
        <rect x="55" y="125" width="5" height="5" fill="white"/>
        <rect x="75" y="125" width="5" height="5" fill="white"/>
        <rect x="55" y="135" width="5" height="5" fill="white"/>
        <rect x="65" y="135" width="5" height="5" fill="white"/>
        <rect x="85" y="135" width="5" height="5" fill="white"/>
        <rect x="55" y="145" width="5" height="5" fill="white"/>
        <rect x="75" y="145" width="5" height="5" fill="white"/>
        <rect x="85" y="145" width="5" height="5" fill="white"/>
        
        {/* Checkmark for compliance */}
        <circle cx="125" cy="155" r="12" fill="#10b981"/>
        <path d="M120 155 L123 158 L130 151" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </g>
      
      {/* ZATCA Logo representation */}
      <g transform="translate(20, 20)">
        <rect x="0" y="0" width="40" height="30" rx="4" fill="#059669"/>
        <text x="20" y="18" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">ZATCA</text>
      </g>
      
      {/* Compliance badges */}
      <g transform="translate(240, 20)">
        <circle cx="15" cy="15" r="15" fill="#10b981"/>
        <text x="15" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">✓</text>
      </g>
      
      {/* Simple text labels */}
      <text x="150" y="235" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="bold">ZATCA E-Invoicing</text>
    </svg>
  );
};

export default ZatcaEInvoicing;
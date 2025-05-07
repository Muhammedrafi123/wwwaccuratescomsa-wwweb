import { SVGProps } from "react";

export default function OdooFeaturesDiagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="600" height="400" rx="8" fill="#FFFFFF" />
      
      {/* Center Circle */}
      <circle cx="300" cy="200" r="70" fill="#1ea18c" opacity="0.9" />
      <text x="300" y="190" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">Odoo ERP</text>
      <text x="300" y="210" fontSize="14" fill="white" textAnchor="middle">Core System</text>
      
      {/* Accounting Module */}
      <circle cx="150" cy="120" r="50" fill="#714B67" opacity="0.9" />
      <text x="150" y="120" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">Accounting</text>
      <line x1="210" y1="150" x2="250" y2="170" stroke="#714B67" strokeWidth="2" />
      
      {/* Inventory Module */}
      <circle cx="450" cy="120" r="50" fill="#714B67" opacity="0.9" />
      <text x="450" y="120" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">Inventory</text>
      <line x1="390" y1="150" x2="350" y2="170" stroke="#714B67" strokeWidth="2" />
      
      {/* CRM Module */}
      <circle cx="120" cy="280" r="50" fill="#714B67" opacity="0.9" />
      <text x="120" y="280" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">CRM</text>
      <line x1="180" y1="260" x2="240" y2="230" stroke="#714B67" strokeWidth="2" />
      
      {/* Manufacturing Module */}
      <circle cx="300" cy="350" r="50" fill="#714B67" opacity="0.9" />
      <text x="300" y="350" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">Manufacturing</text>
      <line x1="300" y1="290" x2="300" y2="270" stroke="#714B67" strokeWidth="2" />
      
      {/* HR Module */}
      <circle cx="480" cy="280" r="50" fill="#714B67" opacity="0.9" />
      <text x="480" y="280" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">HR & Payroll</text>
      <line x1="420" y1="260" x2="360" y2="230" stroke="#714B67" strokeWidth="2" />
      
      {/* POS & Website Features */}
      <circle cx="150" cy="200" r="30" fill="#1ea18c" opacity="0.7" />
      <text x="150" y="200" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">Point of Sale</text>
      <line x1="180" y1="200" x2="230" y2="200" stroke="#1ea18c" strokeWidth="2" />
      
      <circle cx="450" cy="200" r="30" fill="#1ea18c" opacity="0.7" />
      <text x="450" y="200" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">E-Commerce</text>
      <line x1="420" y1="200" x2="370" y2="200" stroke="#1ea18c" strokeWidth="2" />
      
      {/* Title */}
      <text x="300" y="50" fontSize="24" fontWeight="bold" fill="#333333" textAnchor="middle">
        Odoo ERP Features
      </text>
    </svg>
  );
}
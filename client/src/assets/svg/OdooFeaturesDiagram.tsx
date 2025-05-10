import { SVGProps } from "react";

export default function OdooFeaturesDiagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooFeaturesDiagramTitle odooFeaturesDiagramDesc"
      {...props}
    >
      <title id="odooFeaturesDiagramTitle">Odoo ERP Modules for Saudi Businesses</title>
      <desc id="odooFeaturesDiagramDesc">A diagram showing Odoo ERP core system in the center with connected modules including Sales & CRM, Inventory, Accounting, ZATCA E-Invoicing, Manufacturing, HR & Payroll, Project Management, and Arabic Localization.</desc>
      <rect width="800" height="500" rx="8" fill="#F8F9FA" />
      
      {/* Main Center Circle */}
      <circle cx="400" cy="250" r="80" fill="#714B67" />
      <text x="400" y="235" fontFamily="sans-serif" fontSize="20" fill="white" fontWeight="bold" textAnchor="middle">
        Odoo ERP
      </text>
      <text x="400" y="260" fontFamily="sans-serif" fontSize="16" fill="white" textAnchor="middle">
        Core System
      </text>
      <text x="400" y="280" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Integrated Platform
      </text>
      
      {/* Sales & CRM Module */}
      <circle cx="250" cy="120" r="60" fill="#1ea18c" />
      <text x="250" y="115" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        Sales & CRM
      </text>
      <text x="250" y="135" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Leads, Opportunities,
      </text>
      <text x="250" y="150" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Quotes, Orders
      </text>
      <line x1="297" y1="160" x2="345" y2="200" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* Inventory Module */}
      <circle cx="550" cy="120" r="60" fill="#1ea18c" />
      <text x="550" y="115" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        Inventory
      </text>
      <text x="550" y="135" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Stock, Warehousing,
      </text>
      <text x="550" y="150" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Logistics
      </text>
      <line x1="503" y1="160" x2="455" y2="200" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* Accounting Module */}
      <circle cx="200" cy="250" r="60" fill="#1ea18c" />
      <text x="200" y="245" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        Accounting
      </text>
      <text x="200" y="265" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Finance, Reports,
      </text>
      <text x="200" y="280" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Taxes
      </text>
      <line x1="260" y1="250" x2="320" y2="250" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* ZATCA Module */}
      <circle cx="120" cy="380" r="60" fill="#1ea18c" />
      <text x="120" y="375" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        ZATCA
      </text>
      <text x="120" y="395" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        E-Invoicing, VAT,
      </text>
      <text x="120" y="410" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Compliance
      </text>
      <line x1="167" y1="345" x2="330" y2="300" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* Manufacturing Module */}
      <circle cx="600" cy="250" r="60" fill="#1ea18c" />
      <text x="600" y="245" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        Manufacturing
      </text>
      <text x="600" y="265" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Production, MRP,
      </text>
      <text x="600" y="280" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Quality Control
      </text>
      <line x1="540" y1="250" x2="480" y2="250" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* HR Module */}
      <circle cx="550" cy="380" r="60" fill="#1ea18c" />
      <text x="550" y="375" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        HR & Payroll
      </text>
      <text x="550" y="395" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Employees, Leave,
      </text>
      <text x="550" y="410" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Saudi Labor Laws
      </text>
      <line x1="503" y1="340" x2="455" y2="300" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* Project Management Module */}
      <circle cx="400" cy="420" r="60" fill="#1ea18c" />
      <text x="400" y="415" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        Project
      </text>
      <text x="400" y="435" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Tasks, Timesheets,
      </text>
      <text x="400" y="450" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Planning
      </text>
      <line x1="400" y1="360" x2="400" y2="330" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* Arabic Support */}
      <circle cx="280" cy="380" r="60" fill="#1ea18c" />
      <text x="280" y="375" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="middle">
        Arabic
      </text>
      <text x="280" y="395" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Localization, RTL,
      </text>
      <text x="280" y="410" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
        Translation
      </text>
      <line x1="322" y1="340" x2="360" y2="310" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* Diagram Title */}
      <text x="400" y="30" fontFamily="sans-serif" fontSize="24" fill="#333" fontWeight="bold" textAnchor="middle">
        Odoo ERP Modules for Saudi Businesses
      </text>
      <text x="400" y="55" fontFamily="sans-serif" fontSize="14" fill="#666" textAnchor="middle">
        Core Modules and Integration Points
      </text>
    </svg>
  );
}
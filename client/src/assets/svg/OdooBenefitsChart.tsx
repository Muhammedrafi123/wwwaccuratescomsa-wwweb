import { SVGProps } from "react";

export default function OdooBenefitsChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooBenefitsChartTitle odooBenefitsChartDesc"
      {...props}
    >
      <title id="odooBenefitsChartTitle">Key Benefits of Odoo ERP Implementation for Saudi Businesses</title>
      <desc id="odooBenefitsChartDesc">A chart showing the main benefits of Odoo ERP including improved efficiency, cost reduction, centralized data management, real-time insights, compliance with Saudi regulations, and scalability.</desc>
      <rect width="800" height="400" rx="8" fill="#F8F9FA" />
      
      {/* Improved Efficiency Bar */}
      <rect x="100" y="60" width="500" height="40" rx="4" fill="#1ea18c" opacity="0.9" />
      <text x="110" y="85" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold">
        Improved Efficiency
      </text>
      <text x="610" y="85" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="end">
        95%
      </text>
      
      {/* Cost Reduction Bar */}
      <rect x="100" y="110" width="430" height="40" rx="4" fill="#1ea18c" opacity="0.8" />
      <text x="110" y="135" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold">
        Cost Reduction
      </text>
      <text x="540" y="135" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="end">
        85%
      </text>
      
      {/* Enhanced Reporting Bar */}
      <rect x="100" y="160" width="460" height="40" rx="4" fill="#1ea18c" opacity="0.8" />
      <text x="110" y="185" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold">
        Enhanced Reporting
      </text>
      <text x="570" y="185" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="end">
        90%
      </text>
      
      {/* ZATCA Compliance Bar */}
      <rect x="100" y="210" width="500" height="40" rx="4" fill="#1ea18c" opacity="0.9" />
      <text x="110" y="235" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold">
        ZATCA Compliance
      </text>
      <text x="610" y="235" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="end">
        100%
      </text>
      
      {/* Improved Customer Service Bar */}
      <rect x="100" y="260" width="430" height="40" rx="4" fill="#1ea18c" opacity="0.8" />
      <text x="110" y="285" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold">
        Improved Customer Service
      </text>
      <text x="540" y="285" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="end">
        85%
      </text>
      
      {/* Scalability Bar */}
      <rect x="100" y="310" width="480" height="40" rx="4" fill="#1ea18c" opacity="0.85" />
      <text x="110" y="335" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold">
        Scalability
      </text>
      <text x="590" y="335" fontFamily="sans-serif" fontSize="16" fill="white" fontWeight="bold" textAnchor="end">
        95%
      </text>
      
      {/* Chart Title */}
      <text x="400" y="30" fontFamily="sans-serif" fontSize="20" fill="#333" fontWeight="bold" textAnchor="middle">
        Benefits of Odoo ERP Implementation
      </text>
      
      {/* X Axis */}
      <line x1="100" y1="360" x2="650" y2="360" stroke="#333" strokeWidth="2" />
      <text x="375" y="385" fontFamily="sans-serif" fontSize="14" fill="#666" textAnchor="middle">
        Percentage of Businesses Reporting Benefit
      </text>
      
      {/* Y Axis */}
      <line x1="100" y1="60" x2="100" y2="360" stroke="#333" strokeWidth="2" />
      
      {/* X Axis Labels */}
      <text x="200" y="375" fontFamily="sans-serif" fontSize="12" fill="#666" textAnchor="middle">
        25%
      </text>
      <text x="300" y="375" fontFamily="sans-serif" fontSize="12" fill="#666" textAnchor="middle">
        50%
      </text>
      <text x="400" y="375" fontFamily="sans-serif" fontSize="12" fill="#666" textAnchor="middle">
        75%
      </text>
      <text x="500" y="375" fontFamily="sans-serif" fontSize="12" fill="#666" textAnchor="middle">
        90%
      </text>
      <text x="600" y="375" fontFamily="sans-serif" fontSize="12" fill="#666" textAnchor="middle">
        100%
      </text>
    </svg>
  );
}
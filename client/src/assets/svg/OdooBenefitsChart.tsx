import { SVGProps } from "react";

export default function OdooBenefitsChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="600" height="400" rx="8" fill="#FFFFFF" />
      
      {/* Main Container */}
      <rect x="50" y="80" width="500" height="240" rx="8" fill="#F5F8FF" stroke="#DDDDDD" />
      
      {/* Center Title Box */}
      <rect x="200" y="50" width="200" height="60" rx="8" fill="#1ea18c" />
      <text x="300" y="85" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        Benefits of Odoo ERP
      </text>
      
      {/* Top Left Box */}
      <rect x="80" y="120" width="160" height="70" rx="8" fill="#FFFFFF" stroke="#1ea18c" strokeWidth="2" />
      <text x="160" y="145" fontSize="14" fontWeight="bold" fill="#000000" textAnchor="middle">
        Increased Efficiency
      </text>
      <text x="160" y="165" fontSize="12" fill="#666666" textAnchor="middle">
        Streamlined operations
      </text>
      
      {/* Top Right Box */}
      <rect x="360" y="120" width="160" height="70" rx="8" fill="#FFFFFF" stroke="#714B67" strokeWidth="2" />
      <text x="440" y="145" fontSize="14" fontWeight="bold" fill="#000000" textAnchor="middle">
        Better Decision Making
      </text>
      <text x="440" y="165" fontSize="12" fill="#666666" textAnchor="middle">
        Real-time analytics
      </text>
      
      {/* Bottom Left Box */}
      <rect x="80" y="210" width="160" height="70" rx="8" fill="#FFFFFF" stroke="#714B67" strokeWidth="2" />
      <text x="160" y="235" fontSize="14" fontWeight="bold" fill="#000000" textAnchor="middle">
        Cost Reduction
      </text>
      <text x="160" y="255" fontSize="12" fill="#666666" textAnchor="middle">
        Lower operational costs
      </text>
      
      {/* Bottom Right Box */}
      <rect x="360" y="210" width="160" height="70" rx="8" fill="#FFFFFF" stroke="#1ea18c" strokeWidth="2" />
      <text x="440" y="235" fontSize="14" fontWeight="bold" fill="#000000" textAnchor="middle">
        Scalability
      </text>
      <text x="440" y="255" fontSize="12" fill="#666666" textAnchor="middle">
        Grows with your business
      </text>

      {/* Connecting Lines */}
      <line x1="250" y1="80" x2="160" y2="120" stroke="#1ea18c" strokeWidth="2" />
      <line x1="350" y1="80" x2="440" y2="120" stroke="#714B67" strokeWidth="2" />
      <line x1="160" y1="190" x2="160" y2="210" stroke="#714B67" strokeWidth="2" />
      <line x1="440" y1="190" x2="440" y2="210" stroke="#1ea18c" strokeWidth="2" />
    </svg>
  );
}
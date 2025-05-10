import { SVGProps } from "react";

export default function OdooBenefitsFlowchart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooBenefitsFlowchartTitle"
      {...props}
    >
      <title id="odooBenefitsFlowchartTitle">Benefits Achieved with Odoo 17</title>
      
      {/* Background */}
      <rect width="800" height="300" fill="white" fillOpacity="0.03" rx="8" />
      
      {/* Horizontal Flow Chart */}
      <g transform="translate(400, 150)">
        {/* Central Box */}
        <rect x="-100" y="-50" width="200" height="100" rx="15" fill="rgba(30, 161, 140, 0.6)" />
        <text x="0" y="0" fontFamily="sans-serif" fontSize="18" fill="white" textAnchor="middle" fontWeight="bold">
          Benefits with
        </text>
        <text x="0" y="30" fontFamily="sans-serif" fontSize="18" fill="white" textAnchor="middle" fontWeight="bold">
          Odoo 17
        </text>
        
        {/* Left Side Benefits */}
        <g transform="translate(-250, 0)">
          <rect x="-100" y="-100" width="200" height="70" rx="10" fill="rgba(30, 161, 140, 0.4)" />
          <text x="0" y="-75" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Increased Efficiency
          </text>
          <text x="0" y="-55" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
            Streamlined workflows
          </text>
          
          <rect x="-100" y="15" width="200" height="70" rx="10" fill="rgba(30, 161, 140, 0.4)" />
          <text x="0" y="40" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Cost Reduction
          </text>
          <text x="0" y="60" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
            Lower operational costs
          </text>
          
          {/* Connecting Lines */}
          <line x1="100" y1="-65" x2="150" y2="0" stroke="white" strokeWidth="2" />
          <line x1="100" y1="45" x2="150" y2="0" stroke="white" strokeWidth="2" />
        </g>
        
        {/* Right Side Benefits */}
        <g transform="translate(250, 0)">
          <rect x="-100" y="-100" width="200" height="70" rx="10" fill="rgba(30, 161, 140, 0.4)" />
          <text x="0" y="-75" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Better Decision Making
          </text>
          <text x="0" y="-55" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
            Real-time analytics
          </text>
          
          <rect x="-100" y="15" width="200" height="70" rx="10" fill="rgba(30, 161, 140, 0.4)" />
          <text x="0" y="40" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Enhanced Collaboration
          </text>
          <text x="0" y="60" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
            Centralized data access
          </text>
          
          {/* Connecting Lines */}
          <line x1="-100" y1="-65" x2="-150" y2="0" stroke="white" strokeWidth="2" />
          <line x1="-100" y1="45" x2="-150" y2="0" stroke="white" strokeWidth="2" />
        </g>
      </g>
      
      {/* Accurate Brand */}
      <g transform="translate(400, 20)">
        <text x="0" y="0" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
          ACCURATES
        </text>
      </g>
    </svg>
  );
}
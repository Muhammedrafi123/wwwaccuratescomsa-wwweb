import { SVGProps } from "react";

import { SVGProps } from "react";

export default function OdooBenefitsFlowchart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooBenefitsFlowchartTitle"
      {...props}
    >
      <title id="odooBenefitsFlowchartTitle">Benefits of Odoo 17 Implementation</title>
      
      {/* Background */}
      <rect width="800" height="400" fill="#f8f9fa" rx="8" />
      
      {/* Central Implementation Box */}
      <g transform="translate(400, 200)">
        <rect x="-80" y="-40" width="160" height="80" rx="12" fill="#6b7280" />
        <circle cx="0" cy="-10" r="8" fill="white" />
        <path d="M-4,-14 L-2,-12 L4,-18" stroke="#6b7280" strokeWidth="2" fill="none" />
        <text x="0" y="10" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
          Odoo 17
        </text>
        <text x="0" y="25" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="middle">
          Implementation
        </text>
        
        {/* Operational Improvements - Top Left */}
        <g transform="translate(-200, -120)">
          <rect x="-90" y="-25" width="180" height="50" rx="25" fill="#10b981" />
          <text x="-75" y="-5" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="start" fontWeight="bold">
            📊 Operational Improvements
          </text>
          
          {/* Connected benefits */}
          <text x="-85" y="55" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            📦 Inventory Accuracy
          </text>
          <text x="-85" y="75" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            ⚡ Order Processing Time
          </text>
          <text x="-85" y="95" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            📈 Reporting Efficiency
          </text>
          
          {/* Dashed lines */}
          <path d="M 90,-10 L 200,10" stroke="#d1d5db" strokeWidth="1" strokeDasharray="5,5" />
          <path d="M 0,25 L 0,45" stroke="#d1d5db" strokeWidth="1" strokeDasharray="3,3" />
        </g>
        
        {/* Financial Benefits - Top Right */}
        <g transform="translate(200, -120)">
          <rect x="-90" y="-25" width="180" height="50" rx="25" fill="#a855f7" />
          <text x="-75" y="-5" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="start" fontWeight="bold">
            💰 Financial Benefits
          </text>
          
          {/* Connected benefits */}
          <text x="-85" y="55" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            💵 Cost Reduction
          </text>
          <text x="-85" y="75" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            📦 Inventory Carrying Costs
          </text>
          <text x="-85" y="95" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            📊 Revenue Increase
          </text>
          
          {/* Dashed lines */}
          <path d="M -90,-10 L -200,10" stroke="#d1d5db" strokeWidth="1" strokeDasharray="5,5" />
          <path d="M 0,25 L 0,45" stroke="#d1d5db" strokeWidth="1" strokeDasharray="3,3" />
        </g>
        
        {/* Customer Experience - Bottom */}
        <g transform="translate(0, 120)">
          <rect x="-100" y="-25" width="200" height="50" rx="25" fill="#f59e0b" />
          <text x="-85" y="-5" fontFamily="sans-serif" fontSize="12" fill="white" textAnchor="start" fontWeight="bold">
            👍 Customer Experience
          </text>
          
          {/* Connected benefits */}
          <text x="-95" y="55" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            ✅ Order Accuracy
          </text>
          <text x="-95" y="75" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            ⚡ Customer Service Response Time
          </text>
          <text x="-95" y="95" fontFamily="sans-serif" fontSize="10" fill="#374151" textAnchor="start">
            🔄 Omnichannel Experience
          </text>
          
          {/* Dashed lines */}
          <path d="M 0,-25 L 0,-80" stroke="#d1d5db" strokeWidth="1" strokeDasharray="5,5" />
          <path d="M 0,25 L 0,45" stroke="#d1d5db" strokeWidth="1" strokeDasharray="3,3" />
        </g>
      </g>
          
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
import { SVGProps } from "react";

export default function OdooProjectManagementChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="odooProjectManagementChartTitle odooProjectManagementChartDesc"
      {...props}
    >
      <title id="odooProjectManagementChartTitle">Odoo Project Management Process</title>
      <desc id="odooProjectManagementChartDesc">A circular workflow diagram showing the project management process in Odoo 17</desc>
      
      {/* Background */}
      <rect width="800" height="400" fill="white" fillOpacity="0.05" rx="8" />
      
      {/* Project Management Flow Diagram */}
      <g transform="translate(400, 200)">
        {/* Central Circle */}
        <circle cx="0" cy="0" r="70" fill="rgba(30, 161, 140, 0.2)" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
        <text x="0" y="0" fontFamily="sans-serif" fontSize="18" fill="white" textAnchor="middle" fontWeight="bold">
          Odoo 17
        </text>
        <text x="0" y="25" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">
          Project Management
        </text>
        
        {/* Surrounding Circles and Connecting Lines */}
        {/* Planning */}
        <g>
          <line x1="49" y1="-49" x2="98" y2="-98" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <circle cx="120" cy="-120" r="50" fill="rgba(30, 161, 140, 0.2)" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <text x="120" y="-120" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Planning
          </text>
        </g>
        
        {/* Tasks & Assignments */}
        <g>
          <line x1="49" y1="49" x2="98" y2="98" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <circle cx="120" cy="120" r="50" fill="rgba(30, 161, 140, 0.2)" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <text x="120" y="110" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Tasks &
          </text>
          <text x="120" y="130" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Assignments
          </text>
        </g>
        
        {/* Tracking & Reporting */}
        <g>
          <line x1="-49" y1="49" x2="-98" y2="98" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <circle cx="-120" cy="120" r="50" fill="rgba(30, 161, 140, 0.2)" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <text x="-120" y="110" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Tracking &
          </text>
          <text x="-120" y="130" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Reporting
          </text>
        </g>
        
        {/* Communication */}
        <g>
          <line x1="-49" y1="-49" x2="-98" y2="-98" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <circle cx="-120" cy="-120" r="50" fill="rgba(30, 161, 140, 0.2)" stroke="rgba(30, 161, 140, 0.8)" strokeWidth="2" />
          <text x="-120" y="-120" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
            Communication
          </text>
        </g>
      </g>
      
      {/* Small Odoo Logo */}
      <g transform="translate(720, 350)">
        <circle cx="0" cy="0" r="20" fill="rgba(113, 75, 103, 0.5)" />
        <text x="0" y="5" fontFamily="sans-serif" fontSize="10" textAnchor="middle" fill="white">
          Odoo 17
        </text>
      </g>
    </svg>
  );
}
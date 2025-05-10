import { SVGProps } from "react";

export default function ImplementationApproachesComparisonChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="implementationApproachesChartTitle implementationApproachesChartDesc"
      {...props}
    >
      <title id="implementationApproachesChartTitle">ERP Implementation Approaches Comparison Chart</title>
      <desc id="implementationApproachesChartDesc">A quadrant chart comparing different ERP implementation approaches based on implementation speed and resource intensity</desc>
      
      {/* Background */}
      <rect width="800" height="400" fill="white" />
      
      {/* Grid Lines */}
      <line x1="400" y1="0" x2="400" y2="400" stroke="#CCCCCC" strokeWidth="2" />
      <line x1="0" y1="200" x2="800" y2="200" stroke="#CCCCCC" strokeWidth="2" />
      
      {/* Axis Labels */}
      <text x="400" y="380" fontFamily="sans-serif" fontSize="16" fill="#333333" textAnchor="middle">
        Implementation Speed
      </text>
      <text x="15" y="200" fontFamily="sans-serif" fontSize="16" fill="#333333" textAnchor="middle" transform="rotate(-90, 15, 200)">
        Resource Intensity
      </text>
      
      {/* Quadrant Labels */}
      <text x="200" y="100" fontFamily="sans-serif" fontSize="14" fill="#333333" textAnchor="middle">
        High Resource / Slow Speed
      </text>
      <text x="600" y="100" fontFamily="sans-serif" fontSize="14" fill="#333333" textAnchor="middle">
        High Resource / Fast Speed
      </text>
      <text x="200" y="300" fontFamily="sans-serif" fontSize="14" fill="#333333" textAnchor="middle">
        Low Resource / Slow Speed
      </text>
      <text x="600" y="300" fontFamily="sans-serif" fontSize="14" fill="#333333" textAnchor="middle">
        Low Resource / Fast Speed
      </text>
      
      {/* Arrow Head Definitions */}
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5"
          markerWidth="6" markerHeight="6"
          orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#333333" />
        </marker>
      </defs>
      
      {/* Axis Arrows */}
      <line x1="0" y1="200" x2="780" y2="200" stroke="#333333" strokeWidth="1.5" markerEnd="url(#arrow)" />
      <line x1="400" y1="380" x2="400" y2="20" stroke="#333333" strokeWidth="1.5" markerEnd="url(#arrow)" />
      
      {/* Approaches Circles */}
      <circle cx="650" cy="100" r="50" fill="rgba(113, 75, 103, 0.7)" />
      <circle cx="250" cy="160" r="40" fill="rgba(30, 161, 140, 0.7)" />
      <circle cx="550" cy="300" r="30" fill="rgba(255, 180, 0, 0.7)" />
      <circle cx="350" cy="250" r="35" fill="rgba(50, 120, 200, 0.7)" />
      
      {/* Approach Labels */}
      <text x="650" y="100" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
        Big Bang
      </text>
      <text x="250" y="160" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
        Phased
      </text>
      <text x="550" y="300" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
        Parallel
      </text>
      <text x="350" y="250" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle" fontWeight="bold">
        Hybrid
      </text>
    </svg>
  );
}
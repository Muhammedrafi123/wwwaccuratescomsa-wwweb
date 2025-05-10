import { SVGProps } from "react";

export default function ZatcaComplianceChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 800 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="zatcaComplianceChartTitle zatcaComplianceChartDesc"
      {...props}
    >
      <title id="zatcaComplianceChartTitle">ZATCA E-Invoicing Compliance Steps in Odoo</title>
      <desc id="zatcaComplianceChartDesc">A flowchart showing the four key phases of ZATCA e-invoicing compliance implementation in Odoo: Registration, Setup, Integration, and Ongoing Compliance.</desc>
      <rect width="800" height="400" rx="8" fill="#F8F9FA" />
      
      {/* Title */}
      <text x="400" y="50" fontFamily="sans-serif" fontSize="24" fill="#333" fontWeight="bold" textAnchor="middle">
        ZATCA E-Invoicing Compliance Process
      </text>
      
      {/* Step 1: Registration */}
      <rect x="100" y="100" width="150" height="80" rx="8" fill="#714B67" />
      <text x="175" y="140" fontFamily="sans-serif" fontSize="18" fill="white" fontWeight="bold" textAnchor="middle">Phase 1</text>
      <text x="175" y="164" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">Registration</text>
      
      {/* Step 2: Setup */}
      <rect x="300" y="100" width="150" height="80" rx="8" fill="#714B67" />
      <text x="375" y="140" fontFamily="sans-serif" fontSize="18" fill="white" fontWeight="bold" textAnchor="middle">Phase 2</text>
      <text x="375" y="164" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">ZATCA Setup</text>
      
      {/* Step 3: Integration */}
      <rect x="500" y="100" width="150" height="80" rx="8" fill="#714B67" />
      <text x="575" y="140" fontFamily="sans-serif" fontSize="18" fill="white" fontWeight="bold" textAnchor="middle">Phase 3</text>
      <text x="575" y="164" fontFamily="sans-serif" fontSize="14" fill="white" textAnchor="middle">Odoo Integration</text>
      
      {/* Step 1 Details */}
      <rect x="100" y="220" width="150" height="140" rx="8" fill="#1ea18c" fillOpacity="0.1" stroke="#1ea18c" strokeWidth="2" />
      <text x="175" y="245" fontFamily="sans-serif" fontSize="14" fill="#333" fontWeight="bold" textAnchor="middle">Registration</text>
      <foreignObject x="110" y="255" width="130" height="100">
        <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#444', padding: '5px' }}>
          • ZATCA Portal Registration<br />
          • Obtain Digital Certificates<br />
          • Compliance CSIDs<br />
          • Verify Eligibility<br />
        </div>
      </foreignObject>
      
      {/* Step 2 Details */}
      <rect x="300" y="220" width="150" height="140" rx="8" fill="#1ea18c" fillOpacity="0.1" stroke="#1ea18c" strokeWidth="2" />
      <text x="375" y="245" fontFamily="sans-serif" fontSize="14" fill="#333" fontWeight="bold" textAnchor="middle">ZATCA Setup</text>
      <foreignObject x="310" y="255" width="130" height="100">
        <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#444', padding: '5px' }}>
          • Digital Certificate Upload<br />
          • Configure VAT Settings<br />
          • Enable E-Invoicing<br />
          • Test ZATCA Connection<br />
        </div>
      </foreignObject>
      
      {/* Step 3 Details */}
      <rect x="500" y="220" width="150" height="140" rx="8" fill="#1ea18c" fillOpacity="0.1" stroke="#1ea18c" strokeWidth="2" />
      <text x="575" y="245" fontFamily="sans-serif" fontSize="14" fill="#333" fontWeight="bold" textAnchor="middle">Odoo Integration</text>
      <foreignObject x="510" y="255" width="130" height="100">
        <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#444', padding: '5px' }}>
          • Install ZATCA Module<br />
          • Configure Invoice Types<br />
          • Set Up QR Codes<br />
          • Test Submissions<br />
        </div>
      </foreignObject>
      
      {/* Arrows */}
      <line x1="250" y1="140" x2="300" y2="140" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      <polygon points="300,140 290,135 290,145" fill="#666" />
      
      <line x1="450" y1="140" x2="500" y2="140" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      <polygon points="500,140 490,135 490,145" fill="#666" />
      
      <line x1="175" y1="180" x2="175" y2="220" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      <polygon points="175,220 170,210 180,210" fill="#666" />
      
      <line x1="375" y1="180" x2="375" y2="220" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      <polygon points="375,220 370,210 380,210" fill="#666" />
      
      <line x1="575" y1="180" x2="575" y2="220" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
      <polygon points="575,220 570,210 580,210" fill="#666" />
    </svg>
  );
}
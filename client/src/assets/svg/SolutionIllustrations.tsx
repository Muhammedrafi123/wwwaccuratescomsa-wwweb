import { SVGProps } from "react";

export function ManufacturingIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 200"
      fill="none"
      {...props}
    >
      <rect width="300" height="200" rx="10" fill="#1ea18c" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M150 180C171.539 180 189 162.539 189 141C189 119.461 171.539 102 150 102C128.461 102 111 119.461 111 141C111 162.539 128.461 180 150 180Z"
        fill="#168f7c"
      />
      
      {/* Factory icon */}
      <rect x="110" y="50" width="80" height="60" rx="4" fill="white" />
      <rect x="130" y="30" width="40" height="20" rx="2" fill="white" />
      <rect x="140" y="20" width="20" height="10" rx="1" fill="white" />
      
      {/* Windows */}
      <rect x="120" y="65" width="15" height="12" rx="1" fill="#e6f7f4" />
      <rect x="142.5" y="65" width="15" height="12" rx="1" fill="#e6f7f4" />
      <rect x="165" y="65" width="15" height="12" rx="1" fill="#e6f7f4" />
      
      {/* Door */}
      <rect x="142.5" y="85" width="15" height="25" rx="1" fill="#714B67" />
      
      {/* Gears */}
      <circle cx="220" cy="60" r="20" fill="white" />
      <circle cx="220" cy="60" r="15" fill="#dff5f0" />
      <circle cx="220" cy="60" r="5" fill="#714B67" />
      
      <path
        d="M220 45V50M235 60H230M220 75V70M205 60H210M230 50L227 53M230 70L227 67M210 70L213 67M210 50L213 53"
        stroke="#714B67"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Manufacturing elements */}
      <path
        d="M80 140H220"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />
      
      <rect x="100" y="130" width="15" height="10" rx="1" fill="white" />
      <rect x="130" y="130" width="15" height="10" rx="1" fill="white" />
      <rect x="160" y="130" width="15" height="10" rx="1" fill="white" />
      <rect x="190" y="130" width="15" height="10" rx="1" fill="white" />
    </svg>
  );
}

export function ZatcaIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 200"
      fill="none"
      {...props}
    >
      <rect width="300" height="200" rx="10" fill="#1ea18c" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M150 180C171.539 180 189 162.539 189 141C189 119.461 171.539 102 150 102C128.461 102 111 119.461 111 141C111 162.539 128.461 180 150 180Z"
        fill="#168f7c"
      />
      
      {/* Background papers */}
      <path
        d="M170 60 L220 40 L200 140 L150 160 Z"
        fill="#ffffff"
        opacity="0.7"
      />
      <path
        d="M120 50 L170 30 L190 130 L140 150 Z"
        fill="#ffffff"
        opacity="0.5"
      />
      <path
        d="M80 70 L130 50 L150 140 L100 160 Z"
        fill="#ffffff"
        opacity="0.9"
      />
      
      {/* Calculator */}
      <rect x="90" y="60" width="60" height="80" rx="8" fill="#0a0b1e" />
      <rect x="97" y="70" width="45" height="15" rx="2" fill="#d1d5db" />
      
      {/* Calculator buttons */}
      <rect x="97" y="90" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="110" y="90" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="123" y="90" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="136" y="90" width="10" height="10" rx="2" fill="#d1d5db" />
      
      <rect x="97" y="103" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="110" y="103" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="123" y="103" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="136" y="103" width="10" height="10" rx="2" fill="#ffa500" />
      
      <rect x="97" y="116" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="110" y="116" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="123" y="116" width="10" height="10" rx="2" fill="#d1d5db" />
      <rect x="136" y="116" width="10" height="10" rx="2" fill="#d1d5db" />
      
      {/* Coin */}
      <circle cx="170" cy="90" r="30" fill="#ffa500" />
      <circle cx="170" cy="90" r="25" fill="#ffb732" />
      <path
        d="M170 75 L170 105 M165 80 L165 100 M175 80 L175 100"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      
      {/* ZATCA Text */}
      <rect x="90" y="150" width="135" height="25" rx="2" fill="#0a0b1e" />
      
      {/* ZATCA as paths instead of text */}
      <path d="M105 158H125L110 168H130" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M135 158H145V168M135 168H145V163" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 158H165L165 168H150" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M170 158H185L185 168H170L170 163H180" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RentalIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 200"
      fill="none"
      {...props}
    >
      <rect width="300" height="200" rx="10" fill="#5F42FF" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M150 180C171.539 180 189 162.539 189 141C189 119.461 171.539 102 150 102C128.461 102 111 119.461 111 141C111 162.539 128.461 180 150 180Z"
        fill="#4935cc"
      />
      <rect x="70" y="40" width="80" height="100" rx="8" fill="white" />
      <rect x="85" y="55" width="50" height="6" rx="2" fill="#E2E8F0" />
      <rect x="85" y="70" width="40" height="6" rx="2" fill="#E2E8F0" />
      <rect x="85" y="85" width="30" height="6" rx="2" fill="#E2E8F0" />
      <rect x="85" y="100" width="40" height="6" rx="2" fill="#E2E8F0" />
      <rect x="85" y="115" width="30" height="6" rx="2" fill="#E2E8F0" />
      <rect x="160" y="40" width="70" height="100" rx="8" fill="white" />
      <rect x="170" y="55" width="50" height="6" rx="2" fill="#E2E8F0" />
      <path
        d="M170 70L180 80L190 70"
        stroke="#5F42FF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="180" cy="100" r="15" fill="#EEF1FF" />
      <path
        d="M175 100H185M180 95V105"
        stroke="#5F42FF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="170" y="125" width="40" height="6" rx="2" fill="#E2E8F0" />
      <path
        d="M100 160H200"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="12 12"
      />
    </svg>
  );
}

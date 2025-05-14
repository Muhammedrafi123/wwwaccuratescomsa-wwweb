import { SVGProps } from "react";

export default function ZatcaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 600"
      fill="none"
      {...props}
    >
      {/* Background papers */}
      <path
        d="M400 200 L500 150 L450 500 L350 550 Z"
        fill="#f0f0f0"
        opacity="0.7"
      />
      <path
        d="M200 150 L350 100 L400 450 L250 500 Z"
        fill="#f0f0f0"
        opacity="0.5"
      />
      <path
        d="M100 200 L250 150 L300 400 L150 450 Z"
        fill="#f0f0f0"
        opacity="0.9"
      />
      
      {/* Calculator */}
      <rect x="150" y="180" width="180" height="240" rx="20" fill="#0a0b1e" />
      <rect x="170" y="210" width="140" height="40" rx="5" fill="#d1d5db" />
      
      {/* Calculator buttons */}
      <rect x="170" y="260" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="210" y="260" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="250" y="260" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="290" y="260" width="30" height="30" rx="5" fill="#d1d5db" />
      
      <rect x="170" y="300" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="210" y="300" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="250" y="300" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="290" y="300" width="30" height="30" rx="5" fill="#d1d5db" />
      
      <rect x="170" y="340" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="210" y="340" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="250" y="340" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="290" y="340" width="30" height="30" rx="5" fill="#ffa500" />
      
      <rect x="170" y="380" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="210" y="380" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="250" y="380" width="30" height="30" rx="5" fill="#d1d5db" />
      <rect x="290" y="380" width="30" height="30" rx="5" fill="#d1d5db" />
      
      {/* Coin */}
      <circle cx="400" cy="270" r="80" fill="#ffa500" />
      <circle cx="400" cy="270" r="70" fill="#ffb732" />
      <path
        d="M400 220 L400 320 M380 240 L380 300 M420 240 L420 300"
        stroke="white"
        strokeWidth="15"
        strokeLinecap="round"
      />
      
      {/* ZATCA Text */}
      <path
        d="M130 500 L230 500 L140 550 L240 550"
        stroke="#0a0b1e"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M260 500 L340 500 L340 550 M260 550 L340 525"
        stroke="#0a0b1e"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M360 500 L440 500 L440 550 L360 550"
        stroke="#0a0b1e"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M460 500 L520 500 L520 550 L460 550 L460 525 L510 525"
        stroke="#0a0b1e"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
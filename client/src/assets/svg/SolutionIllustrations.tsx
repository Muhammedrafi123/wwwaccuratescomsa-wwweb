import { SVGProps } from "react";

export function ZatcaIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 200"
      fill="none"
      {...props}
    >
      <rect width="300" height="200" rx="10" fill="#28A745" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M150 180C171.539 180 189 162.539 189 141C189 119.461 171.539 102 150 102C128.461 102 111 119.461 111 141C111 162.539 128.461 180 150 180Z"
        fill="#1a7431"
      />
      <rect x="90" y="40" width="120" height="80" rx="8" fill="white" />
      <rect x="105" y="55" width="90" height="10" rx="2" fill="#E2E8F0" />
      <rect x="105" y="75" width="60" height="10" rx="2" fill="#E2E8F0" />
      <rect x="105" y="95" width="40" height="10" rx="2" fill="#E2E8F0" />
      <rect x="195" y="85" width="30" height="30" rx="4" fill="#E2E8F0" />
      <path
        d="M200 95L205 100L210 95M200 105L205 100L210 105"
        stroke="#28A745"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="225" cy="55" r="10" fill="#E8F9EE" />
      <path
        d="M222 55L225 58L228 55"
        stroke="#28A745"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 140L150 80L240 140"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="12 12"
      />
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

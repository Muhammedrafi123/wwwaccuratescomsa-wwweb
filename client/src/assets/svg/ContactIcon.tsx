import { SVGProps } from "react";

export default function ContactIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 220"
      fill="none"
      {...props}
    >
      <path
        d="M130 80L90 120M90 80L130 120"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <rect
        x="50"
        y="50"
        width="120"
        height="120"
        rx="10"
        stroke="currentColor"
        strokeWidth="8"
      />
      <path
        d="M50 75C50 75 45 75 45 70C45 50 45 35 60 35C95 35 125 35 160 35C175 35 175 50 175 70C175 75 170 75 170 75"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M110 175C110 175 110 180 105 180C85 180 70 180 70 195C70 230 70 260 70 295C70 310 85 310 105 310C110 310 110 305 110 305"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        transform="rotate(-90 110 175)"
      />
    </svg>
  );
}
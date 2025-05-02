import { SVGProps } from "react";

export default function AccurateLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Three horizontal teal bars */}
      <rect x="10" y="12" width="25" height="5" fill="#00B398" />
      <rect x="10" y="19" width="25" height="5" fill="#00B398" />
      <rect x="10" y="26" width="25" height="5" fill="#00B398" />
      
      {/* accurate text */}
      <text x="45" y="26" font-family="Arial" font-weight="bold" font-size="16" fill="#333333">
        Accurate
      </text>
    </svg>
  );
}

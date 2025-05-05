
import { SVGProps } from "react";

export default function AccurateLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1080 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Two horizontal bars */}
      <rect x="0" y="60" width="120" height="30" fill="#00A88E" />
      <rect x="0" y="110" width="120" height="30" fill="#00A88E" />
      
      {/* Text "accurate" */}
      <text
        x="160"
        y="120"
        fill="currentColor"
        fontSize="110"
        fontWeight="700"
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        letterSpacing="-2"
      >
        accurate
      </text>
    </svg>
  );
}

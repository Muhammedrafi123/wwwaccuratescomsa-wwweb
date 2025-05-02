import { SVGProps } from "react";

export default function AccurateLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Two horizontal teal bars */}
      <rect x="10" y="14" width="25" height="5" fill="#00B398" />
      <rect x="10" y="24" width="25" height="5" fill="#00B398" />
    </svg>
  );
}

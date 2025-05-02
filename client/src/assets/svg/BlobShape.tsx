import { SVGProps } from "react";

export default function BlobShape(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M47.1,-51.5C59.2,-39.9,66.1,-22.9,67.1,-5.9C68.2,11.1,63.3,28.3,52.2,40.4C41.1,52.6,23.7,59.7,4.7,56.3C-14.3,52.9,-35,39,-47.7,21.5C-60.3,4,-65,-17.2,-57.9,-33.5C-50.8,-49.9,-31.9,-61.5,-12.2,-63.1C7.6,-64.8,35,-63.5,47.1,-51.5Z" 
        transform="translate(100 100)" 
      />
    </svg>
  );
}

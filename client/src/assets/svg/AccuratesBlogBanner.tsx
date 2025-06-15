import { SVGProps } from 'react';

interface AccuratesBlogBannerProps extends SVGProps<SVGSVGElement> {
  title?: string;
  subtitle?: string;
}

export default function AccuratesBlogBanner({ title, subtitle, ...props }: AccuratesBlogBannerProps) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="accuratesBlogBannerTitle"
      {...props}
    >
      <title id="accuratesBlogBannerTitle">{title || 'Accurates Blog'}</title>
      
      {/* Gradient Background */}
      <defs>
        <linearGradient id="accuratesGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1EA18C" />
          <stop offset="100%" stopColor="#0D8B73" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="1200" height="320" fill="url(#accuratesGradient)" />
      
      {/* Accurates Brand Badge */}
      <g transform="translate(80, 60)">
        <rect 
          x="0" 
          y="0" 
          width="160" 
          height="40" 
          rx="20" 
          fill="none" 
          stroke="white" 
          strokeWidth="2" 
        />
        <text 
          x="80" 
          y="26" 
          fontFamily="Arial, sans-serif" 
          fontSize="16" 
          fontWeight="600" 
          fill="white" 
          textAnchor="middle"
        >
          Accurates
        </text>
      </g>
      
      {/* Main Title */}
      {title && (
        <text 
          x="600" 
          y="160" 
          fontFamily="Arial, sans-serif" 
          fontSize="42" 
          fontWeight="bold" 
          fill="white" 
          textAnchor="middle"
        >
          {title}
        </text>
      )}
      
      {/* Subtitle */}
      {subtitle && (
        <text 
          x="600" 
          y="200" 
          fontFamily="Arial, sans-serif" 
          fontSize="24" 
          fill="white" 
          textAnchor="middle"
          fillOpacity="0.9"
        >
          {subtitle}
        </text>
      )}
      
      {/* Decorative Elements */}
      <g opacity="0.1">
        <circle cx="100" cy="100" r="80" fill="white" />
        <circle cx="1100" cy="220" r="60" fill="white" />
        <circle cx="150" cy="280" r="40" fill="white" />
        <circle cx="1050" cy="80" r="50" fill="white" />
      </g>
      
      {/* Abstract Geometric Shapes */}
      <g opacity="0.15">
        <path d="M900 250 L950 220 L1000 250 L950 280 Z" fill="white" />
        <path d="M200 250 L250 220 L300 250 L250 280 Z" fill="white" />
      </g>
    </svg>
  );
}
import { SVGProps, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export default function HeroIllustration(props: SVGProps<SVGSVGElement>) {
  const svgRef = useRef<SVGSVGElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [animationsEnabled, setAnimationsEnabled] = useState(false);
  const animationsRef = useRef<Animation[]>([]);

  // Initialize animations with optimization
  const initializeAnimations = () => {
    if (!svgRef.current) return;
    
    // Clean up any existing animations
    animationsRef.current.forEach(animation => animation.cancel());
    animationsRef.current = [];

    // These elements will float up and down
    const floatingElements = svgRef.current.querySelectorAll('#floating-element');
    // These elements will pulse
    const pulsingElements = svgRef.current.querySelectorAll('#pulsing-element');
    // These elements will rotate
    const rotatingElements = svgRef.current.querySelectorAll('#rotating-element');
    
    // Odoo logo elements
    const firstO = svgRef.current.querySelector('#odoo-first-o');
    const letterD = svgRef.current.querySelector('#odoo-d');
    const secondO = svgRef.current.querySelector('#odoo-second-o');
    const thirdO = svgRef.current.querySelector('#odoo-third-o');
    
    // Float animation - using lightweight transform
    floatingElements.forEach((element, index) => {
      const delay = index * 0.2; // Reduced delay for faster initial rendering
      const duration = 3 + (index % 2) * 0.5; // Simplified calculation with less randomness
      
      const animation = element.animate([
        { transform: 'translateY(0px)' },
        { transform: 'translateY(-8px)' },
        { transform: 'translateY(0px)' }
      ], {
        duration: duration * 1000,
        iterations: Infinity,
        easing: 'ease-in-out',
        delay: delay * 1000
      });
      
      animationsRef.current.push(animation);
    });
    
    // Pulse animation - using transform for better performance
    pulsingElements.forEach((element, index) => {
      const delay = index * 0.15; // Reduced delay
      
      const animation = element.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.08)' }, // Reduced scale for lighter animation
        { transform: 'scale(1)' }
      ], {
        duration: 2500,
        iterations: Infinity,
        easing: 'ease-in-out',
        delay: delay * 1000
      });
      
      animationsRef.current.push(animation);
    });
    
    // Rotate animation - simpler animation with less variance
    rotatingElements.forEach((element, index) => {
      const delay = index * 0.2; // Reduced delay
      const clockwise = index % 2 === 0;
      const duration = 6; // Fixed duration for predictability
      
      const animation = element.animate([
        { transform: 'rotate(0deg)' },
        { transform: clockwise ? 'rotate(360deg)' : 'rotate(-360deg)' }
      ], {
        duration: duration * 1000,
        iterations: Infinity,
        easing: 'linear',
        delay: delay * 1000
      });
      
      animationsRef.current.push(animation);
    });
    
    // Odoo logo animations
    if (firstO) {
      // Pulsing animation for first O (purple)
      const pulseAnimation = firstO.animate([
        { opacity: 0.8, transform: 'scale(0.95)' },
        { opacity: 1, transform: 'scale(1.05)' },
        { opacity: 0.8, transform: 'scale(0.95)' }
      ], {
        duration: 2000,
        iterations: Infinity,
        easing: 'ease-in-out'
      });
      animationsRef.current.push(pulseAnimation);
    }
    
    // Animated sequential reveal of other letters
    if (letterD) {
      const fadeInAnimation = letterD.animate([
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {
        duration: 600,
        fill: 'forwards',
        easing: 'ease-out',
        delay: 400
      });
      animationsRef.current.push(fadeInAnimation);
    }
    
    if (secondO) {
      const fadeInAnimation = secondO.animate([
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {
        duration: 600,
        fill: 'forwards',
        easing: 'ease-out',
        delay: 700
      });
      animationsRef.current.push(fadeInAnimation);
    }
    
    if (thirdO) {
      const fadeInAnimation = thirdO.animate([
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {
        duration: 600,
        fill: 'forwards',
        easing: 'ease-out',
        delay: 1000
      });
      animationsRef.current.push(fadeInAnimation);
    }
  };

  useEffect(() => {
    if (!svgRef.current) return;
    
    // Don't run animations if user prefers reduced motion
    if (prefersReducedMotion) {
      return;
    }
    
    // Use IntersectionObserver to only animate when in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimationsEnabled(true);
            initializeAnimations();
          } else {
            // Pause animations when not visible to save resources
            animationsRef.current.forEach(anim => anim.pause());
          }
        });
      },
      { threshold: 0.1 } // Start when at least 10% is visible
    );
    
    observer.observe(svgRef.current);
    
    // Fallback for browsers that don't support IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      setAnimationsEnabled(true);
      initializeAnimations();
    }
    
    return () => {
      observer.disconnect();
      animationsRef.current.forEach(animation => animation.cancel());
    };
  }, [prefersReducedMotion]);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 500"
      fill="none"
      {...props}
    >
      <g clipPath="url(#clip0_123_456)">
        <path
          d="M300 420C388.366 420 460 348.366 460 260C460 171.634 388.366 100 300 100C211.634 100 140 171.634 140 260C140 348.366 211.634 420 300 420Z"
          fill="#E8F9EE"
        />
        <g filter="url(#filter0_d)" id="floating-element">
          <rect
            x="220"
            y="180"
            width="220"
            height="160"
            rx="8"
            fill="white"
          />
          <rect
            x="240"
            y="200"
            width="180"
            height="10"
            rx="5"
            fill="#E2E8F0"
          />
          <rect
            x="240"
            y="220"
            width="140"
            height="10"
            rx="5"
            fill="#E2E8F0"
          />
          <rect
            x="240"
            y="240"
            width="180"
            height="80"
            rx="5"
            fill="#EEF1FF"
          />
          <circle cx="260" cy="280" r="10" fill="#28A745" />
          <path
            d="M270 260L290 280L310 260"
            stroke="#5F42FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M380 260L350 300L330 280"
            stroke="#28A745"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g filter="url(#filter1_d)" id="floating-element">
          <path
            d="M160 280C160 271.716 166.716 265 175 265H205C213.284 265 220 271.716 220 280V330C220 338.284 213.284 345 205 345H175C166.716 345 160 338.284 160 330V280Z"
            fill="white"
          />
          <path
            d="M180 300L200 320"
            stroke="#28A745"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M200 300L180 320"
            stroke="#28A745"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="190" cy="280" r="5" fill="#5F42FF" />
        </g>
        <g filter="url(#filter2_d)" id="floating-element">
          <rect
            x="350"
            y="150"
            width="120"
            height="80"
            rx="8"
            fill="white"
          />
          <circle cx="385" cy="190" r="15" fill="#EEF1FF" />
          <path
            d="M380 185L390 195M390 185L380 195"
            stroke="#5F42FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="435" cy="190" r="15" fill="#E8F9EE" />
          <path
            d="M430 190H440M435 185V195"
            stroke="#28A745"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="370"
            y="170"
            width="80"
            height="5"
            rx="2.5"
            fill="#E2E8F0"
          />
        </g>
        <g filter="url(#filter3_d)">
          <path
            d="M360 330C360 321.716 366.716 315 375 315H445C453.284 315 460 321.716 460 330V360C460 368.284 453.284 375 445 375H375C366.716 375 360 368.284 360 360V330Z"
            fill="white"
          />
          <circle cx="380" cy="345" r="10" fill="#E8F9EE" />
          <path
            d="M377 345L380 348L384 342"
            stroke="#28A745"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="400"
            y="335"
            width="40"
            height="4"
            rx="2"
            fill="#E2E8F0"
          />
          <rect
            x="400"
            y="345"
            width="30"
            height="4"
            rx="2"
            fill="#E2E8F0"
          />
          <rect
            x="400"
            y="355"
            width="20"
            height="4"
            rx="2"
            fill="#E2E8F0"
          />
        </g>
        <g filter="url(#filter4_d)" id="pulsing-element">
          <circle cx="300" cy="230" r="30" fill="#28A745" fillOpacity="0.2" />
          <path
            d="M300 210V250M280 230H320"
            stroke="#28A745"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g filter="url(#filter5_d)" id="pulsing-element">
          <circle cx="190" cy="200" r="25" fill="#5F42FF" fillOpacity="0.2" />
          <path
            d="M180 200H200M190 190V210"
            stroke="#5F42FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path
          d="M220 150C220 150 240 130 260 150M220 150H260M220 150V190M260 150V190M220 190H260"
          stroke="#28A745"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M290 100V120M280 110H300"
          stroke="#5F42FF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          id="rotating-element"
        />
        <path
          d="M440 230L450 240L460 230"
          stroke="#28A745"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Odoo Text Group - Added for animation */}
        <g id="odoo-text" transform="translate(200, 340)">
          {/* First 'o' in purple */}
          <circle 
            id="odoo-first-o" 
            cx="25" 
            cy="25" 
            r="20" 
            fill="#875A7B" 
            aria-label="The first O in Odoo"
          />
          <circle cx="25" cy="25" r="12" fill="white" />
          
          {/* 'd' letter */}
          <g id="odoo-d" opacity="0">
            <circle cx="65" cy="25" r="20" fill="#787878" />
            <circle cx="65" cy="25" r="12" fill="white" />
            <rect x="65" y="5" width="8" height="20" fill="#787878" />
          </g>
          
          {/* Second 'o' */}
          <circle 
            id="odoo-second-o" 
            cx="105" 
            cy="25" 
            r="20" 
            fill="#787878" 
            aria-label="The second O in Odoo"
            opacity="0"
          />
          <circle cx="105" cy="25" r="12" fill="white" />
          
          {/* Third 'o' */}
          <circle 
            id="odoo-third-o" 
            cx="145" 
            cy="25" 
            r="20" 
            fill="#787878" 
            aria-label="The third O in Odoo"
            opacity="0"
          />
          <circle cx="145" cy="25" r="12" fill="white" />
        </g>
        <circle cx="240" cy="390" r="10" fill="#5F42FF" fillOpacity="0.2" id="floating-element" />
        <circle cx="380" cy="120" r="8" fill="#28A745" fillOpacity="0.2" id="floating-element" />
        <circle cx="400" cy="400" r="12" fill="#28A745" fillOpacity="0.2" id="pulsing-element" />
      </g>
      <defs>
        <filter
          id="filter0_d"
          x="210"
          y="174"
          width="240"
          height="180"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
        <filter
          id="filter1_d"
          x="150"
          y="259"
          width="80"
          height="96"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
        <filter
          id="filter2_d"
          x="340"
          y="144"
          width="140"
          height="100"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
        <filter
          id="filter3_d"
          x="350"
          y="309"
          width="120"
          height="76"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
        <filter
          id="filter4_d"
          x="260"
          y="194"
          width="80"
          height="80"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
        <filter
          id="filter5_d"
          x="155"
          y="169"
          width="70"
          height="70"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_123_456">
          <rect width="600" height="500" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

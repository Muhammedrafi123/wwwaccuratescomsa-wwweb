import { SVGProps, useRef, useEffect } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

export default function OdooLogo(props: SVGProps<SVGSVGElement>) {
  const svgRef = useRef<SVGSVGElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const animationsRef = useRef<Animation[]>([]);

  useEffect(() => {
    if (!svgRef.current || prefersReducedMotion) return;

    // Clean up any existing animations
    animationsRef.current.forEach(animation => animation.cancel());
    animationsRef.current = [];

    // References to the circles (o's in "odoo")
    const firstCircle = svgRef.current.querySelector('#odoo-first-o');
    const letterD = svgRef.current.querySelector('#odoo-d');
    const secondCircle = svgRef.current.querySelector('#odoo-second-o');
    const thirdCircle = svgRef.current.querySelector('#odoo-third-o');
    
    // Create pulsing animation for the purple "o"
    if (firstCircle) {
      // First animate from gray to purple (highlight)
      const colorAnimation = firstCircle.animate(
        [
          { fill: '#875A7B' }, // Start with the purple color
          { fill: '#875A7B' }  // Keep it purple
        ],
        {
          duration: 200,
          iterations: 1,
          fill: 'forwards'
        }
      );
      
      // Then add a subtle pulse effect
      const pulseAnimation = firstCircle.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.1)' },
          { transform: 'scale(1)' },
        ],
        {
          duration: 2000,
          iterations: Infinity,
          easing: 'ease-in-out',
        }
      );
      
      animationsRef.current.push(colorAnimation, pulseAnimation);
    }
    
    // Create sequence animation for "d" and other "o"s
    const createSequenceAnimation = (element: Element | null, delay: number) => {
      if (!element) return;
      
      // Subtle bounce animation
      const bounceAnimation = element.animate(
        [
          { transform: 'translateY(0)' },
          { transform: 'translateY(-5px)' },
          { transform: 'translateY(0)' },
        ],
        {
          duration: 1000,
          delay: delay,
          iterations: 1,
          easing: 'ease-in-out',
        }
      );
      
      animationsRef.current.push(bounceAnimation);
    };
    
    // Create sequence animations with increasing delays
    createSequenceAnimation(letterD, 300);
    createSequenceAnimation(secondCircle, 600);
    createSequenceAnimation(thirdCircle, 900);
    
    // Use IntersectionObserver for performance optimization
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            // Pause animations when not visible
            animationsRef.current.forEach(anim => anim.pause());
          } else {
            // Resume animations when visible again
            animationsRef.current.forEach(anim => anim.play());
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (svgRef.current) {
      observer.observe(svgRef.current);
    }
    
    return () => {
      observer.disconnect();
      animationsRef.current.forEach(animation => animation.cancel());
    };
  }, [prefersReducedMotion]);

  return (
    <svg 
      ref={svgRef}
      viewBox="0 0 400 150" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Odoo Logo with Animation</title>
      <g id="odoo-logo">
        {/* First 'o' in purple */}
        <circle 
          id="odoo-first-o" 
          cx="80" 
          cy="75" 
          r="40" 
          fill="#875A7B" 
          aria-label="The first O in Odoo"
        />
        <circle cx="80" cy="75" r="25" fill="white" />
        
        {/* 'd' letter */}
        <g id="odoo-d">
          <circle cx="160" cy="75" r="40" fill="#787878" />
          <circle cx="160" cy="75" r="25" fill="white" />
          <rect x="160" y="35" width="15" height="40" fill="#787878" />
        </g>
        
        {/* Second 'o' */}
        <circle 
          id="odoo-second-o" 
          cx="240" 
          cy="75" 
          r="40" 
          fill="#787878" 
          aria-label="The second O in Odoo"
        />
        <circle cx="240" cy="75" r="25" fill="white" />
        
        {/* Third 'o' */}
        <circle 
          id="odoo-third-o" 
          cx="320" 
          cy="75" 
          r="40" 
          fill="#787878" 
          aria-label="The third O in Odoo"
        />
        <circle cx="320" cy="75" r="25" fill="white" />
      </g>
    </svg>
  );
}
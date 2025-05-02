import { useEffect, useRef } from 'react';

interface AnimationOptions {
  duration?: number;
  delay?: number;
  easing?: string;
  iterations?: number;
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
  fill?: 'none' | 'forwards' | 'backwards' | 'both' | 'auto';
}

const defaultOptions: AnimationOptions = {
  duration: 2000,
  easing: 'ease-in-out',
  iterations: Infinity,
  direction: 'alternate',
  fill: 'both',
};

// Optimized animation function with IntersectionObserver to only run when visible
export function useAnimations(containerRef: React.RefObject<SVGSVGElement | null>, enabled: boolean = true) {
  const animationsRef = useRef<Animation[]>([]);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    const svg = containerRef.current;
    
    // Clean up any existing animations
    animationsRef.current.forEach(animation => animation.cancel());
    animationsRef.current = [];

    // Only run animations when the element is in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Initialize animations
            initializeAnimations(svg);
          } else {
            // Pause animations when not visible
            animationsRef.current.forEach((animation) => animation.pause());
          }
        });
      },
      { threshold: 0.1 } // Start when at least 10% of the element is visible
    );

    observer.observe(svg);

    // Initialize animations immediately if intersection observer is not supported
    if (!('IntersectionObserver' in window)) {
      initializeAnimations(svg);
    }

    return () => {
      observer.disconnect();
      animationsRef.current.forEach((animation) => animation.cancel());
      animationsRef.current = [];
    };
  }, [containerRef, enabled]);

  function initializeAnimations(svg: SVGSVGElement) {
    // Get all floating elements
    const floatingElements = svg.querySelectorAll('[id^="floating-element"]');
    floatingElements.forEach((element, index) => {
      const options: AnimationOptions = {
        ...defaultOptions,
        duration: 3000 + (index * 200), // Slightly different durations for visual variety
        delay: index * 100, // Stagger delays for more natural look
      };
      
      const animation = element.animate(
        [
          { transform: 'translateY(0)' },
          { transform: 'translateY(-10px)' },
          { transform: 'translateY(0)' },
        ],
        options
      );
      
      animationsRef.current.push(animation);
    });

    // Get all pulsing elements
    const pulsingElements = svg.querySelectorAll('[id^="pulsing-element"]');
    pulsingElements.forEach((element, index) => {
      const options: AnimationOptions = {
        ...defaultOptions,
        duration: 2000 + (index * 300),
        delay: 150 + (index * 100),
      };
      
      const animation = element.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.1)' },
          { transform: 'scale(1)' },
        ],
        options
      );
      
      animationsRef.current.push(animation);
    });

    // Get all rotating elements
    const rotatingElements = svg.querySelectorAll('[id^="rotating-element"]');
    rotatingElements.forEach((element, index) => {
      const options: AnimationOptions = {
        ...defaultOptions,
        duration: 6000 + (index * 1000),
        delay: 200 + (index * 100),
      };
      
      // Use transform-origin center for rotation
      element.setAttribute('style', 'transform-origin: center;');
      
      const animation = element.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(360deg)' },
        ],
        options
      );
      
      animationsRef.current.push(animation);
    });
  }
}
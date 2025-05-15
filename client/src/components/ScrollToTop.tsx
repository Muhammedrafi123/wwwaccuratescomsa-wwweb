import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

/**
 * Component that scrolls the window to the top when the route changes
 * This is a side-effect component that doesn't render anything
 */
export default function ScrollToTop() {
  const [location] = useLocation();
  const prefersReducedMotion = useReducedMotion();
  
  useEffect(() => {
    // If user prefers reduced motion, scroll instantly
    // Otherwise, use the smooth scrolling behavior from CSS
    if (prefersReducedMotion) {
      window.scrollTo({
        top: 0,
        behavior: 'auto'
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }, [location, prefersReducedMotion]);
  
  // This component doesn't render anything
  return null;
}
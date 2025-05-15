import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useReducedMotion } from './use-reduced-motion';

/**
 * Hook that scrolls the window to the top when the route changes
 */
export function useScrollToTop() {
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
}
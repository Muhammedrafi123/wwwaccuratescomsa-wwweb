import { useState, useEffect } from 'react';

// Hook to detect if user prefers reduced motion
export function useReducedMotion(): boolean {
  // Initialize with user's system preference if available
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    
    // Check if the user has set a preference for reduced motion
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    return query.matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Update state when the preference changes
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    
    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } 
    // Older browsers (Safari)
    else {
      // @ts-ignore - for older browsers that use the deprecated addListener method
      mediaQuery.addListener(handleChange);
      return () => {
        // @ts-ignore
        mediaQuery.removeListener(handleChange);
      };
    }
  }, []);

  return prefersReducedMotion;
}
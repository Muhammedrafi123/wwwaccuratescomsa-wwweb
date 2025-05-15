import { useEffect } from 'react';
import { useLocation } from 'wouter';

/**
 * Component that scrolls the window to the top when the route changes
 * This is a side-effect component that doesn't render anything
 */
export default function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    // Always scroll instantly to top when page changes
    window.scrollTo(0, 0);
  }, [location]);
  
  // This component doesn't render anything
  return null;
}
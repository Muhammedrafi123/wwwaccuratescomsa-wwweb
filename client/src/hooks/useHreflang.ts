import { useLocation } from 'wouter';
import { generateHreflangLinks } from '@/utils/hreflang';
import { useMemo } from 'react';

/**
 * Custom hook to generate hreflang links for the current page
 * @returns Array of hreflang links for the current page
 */
export function useHreflang() {
  const [location] = useLocation();
  
  return useMemo(() => {
    return generateHreflangLinks(location);
  }, [location]);
}
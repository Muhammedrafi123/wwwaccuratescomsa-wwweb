import { useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';

interface HreflangLink {
  lang: string;
  url: string;
}

interface HreflangResponse {
  alternateLanguages: HreflangLink[];
}

/**
 * Custom hook to fetch hreflang links from the database for the current page
 * @returns Array of hreflang links for the current page
 */
export function useHreflang() {
  const [location] = useLocation();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/hreflang', location],
    queryFn: async (): Promise<HreflangResponse> => {
      // Clean the location path for the API call
      const cleanPath = location.startsWith('/') ? location.slice(1) : location;
      const response = await fetch(`/api/hreflang/${cleanPath || ''}`);
      if (!response.ok) {
        throw new Error('Failed to fetch hreflang data');
      }
      return response.json();
    },
    enabled: !!location,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (renamed from cacheTime in v5)
  });

  if (isLoading || error || !data) {
    return [];
  }

  return data.alternateLanguages;
}
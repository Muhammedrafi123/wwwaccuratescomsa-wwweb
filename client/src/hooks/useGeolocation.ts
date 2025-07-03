import { useState, useEffect } from 'react';

interface GeolocationData {
  country: string;
  countryCode: string;
  isLoading: boolean;
  error: string | null;
  isSaudiArabia: boolean;
}

export function useGeolocation(): GeolocationData {
  const [geolocation, setGeolocation] = useState<GeolocationData>({
    country: '',
    countryCode: '',
    isLoading: true,
    error: null,
    isSaudiArabia: false,
  });

  useEffect(() => {
    // For preview environments (Replit), always show Saudi Arabian version
    if (window.location.hostname.includes('replit') || 
        window.location.hostname.includes('repl.co') ||
        window.location.hostname.includes('localhost') ||
        import.meta.env.DEV) {
      setGeolocation({
        country: 'Saudi Arabia',
        countryCode: 'SA',
        isLoading: false,
        error: null,
        isSaudiArabia: true,
      });
      
      // Store in localStorage for consistency
      localStorage.setItem('userGeolocation', JSON.stringify({
        country: 'Saudi Arabia',
        countryCode: 'SA',
        timestamp: Date.now()
      }));
      return;
    }

    // Check localStorage first for cached result
    const cachedGeoData = localStorage.getItem('userGeolocation');
    if (cachedGeoData) {
      try {
        const cached = JSON.parse(cachedGeoData);
        const cacheAge = Date.now() - cached.timestamp;
        // Cache for 24 hours
        if (cacheAge < 24 * 60 * 60 * 1000) {
          setGeolocation({
            country: cached.country,
            countryCode: cached.countryCode,
            isLoading: false,
            error: null,
            isSaudiArabia: cached.countryCode === 'SA',
          });
          return;
        }
      } catch (e) {
        // Invalid cache, proceed with fresh request
      }
    }

    const detectLocation = async () => {
      try {
        // Try multiple geolocation services for reliability
        const services = [
          'https://ipapi.co/json/',
          'https://api.ipgeolocation.io/ipgeo?apiKey=free', // Fallback free service
          'https://ipinfo.io/json',
        ];

        let geoData = null;
        
        for (const service of services) {
          try {
            // Create abort controller for timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000);
            
            const response = await fetch(service, {
              signal: controller.signal,
            });
            
            clearTimeout(timeoutId);
            
            if (response.ok) {
              const data = await response.json();
              
              // Normalize response based on service
              if (service.includes('ipapi.co')) {
                geoData = {
                  country: data.country_name,
                  countryCode: data.country_code,
                };
              } else if (service.includes('ipgeolocation.io')) {
                geoData = {
                  country: data.country_name,
                  countryCode: data.country_code2,
                };
              } else if (service.includes('ipinfo.io')) {
                geoData = {
                  country: data.country,
                  countryCode: data.country,
                };
              }
              
              if (geoData?.countryCode) break;
            }
          } catch (serviceError) {
            console.warn(`Geolocation service ${service} failed:`, serviceError);
            continue;
          }
        }

        if (geoData?.countryCode) {
          const result = {
            country: geoData.country,
            countryCode: geoData.countryCode,
            isLoading: false,
            error: null,
            isSaudiArabia: geoData.countryCode === 'SA',
          };

          // Cache the result
          localStorage.setItem('userGeolocation', JSON.stringify({
            ...geoData,
            timestamp: Date.now(),
          }));

          setGeolocation(result);
        } else {
          throw new Error('Unable to determine location from any service');
        }
      } catch (error) {
        console.error('Geolocation detection failed:', error);
        setGeolocation({
          country: '',
          countryCode: '',
          isLoading: false,
          error: 'Unable to determine your location',
          isSaudiArabia: false,
        });
      }
    };

    detectLocation();
  }, []);

  return geolocation;
}
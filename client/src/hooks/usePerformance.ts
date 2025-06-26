import { useEffect } from 'react';

interface PerformanceMetrics {
  fcp?: number; // First Contentful Paint
  lcp?: number; // Largest Contentful Paint
  cls?: number; // Cumulative Layout Shift
  fid?: number; // First Input Delay
  ttfb?: number; // Time to First Byte
}

export function usePerformance() {
  useEffect(() => {
    // Track Core Web Vitals
    const trackWebVitals = () => {
      if ('web-vital' in window) return;

      // Track FCP (First Contentful Paint)
      const fcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const fcp = entries[entries.length - 1];
        console.log('FCP:', fcp.startTime);
      });
      
      try {
        fcpObserver.observe({ entryTypes: ['paint'] });
      } catch (e) {
        // Silently fail if not supported
      }

      // Track LCP (Largest Contentful Paint)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lcp = entries[entries.length - 1];
        console.log('LCP:', lcp.startTime);
      });
      
      try {
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        // Silently fail if not supported
      }

      // Track CLS (Cumulative Layout Shift)
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        }
        console.log('CLS:', clsValue);
      });
      
      try {
        clsObserver.observe({ entryTypes: ['layout-shift'] });
      } catch (e) {
        // Silently fail if not supported
      }

      // Track FID (First Input Delay)
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const fid = entries[entries.length - 1] as any;
        console.log('FID:', fid.processingStart - fid.startTime);
      });
      
      try {
        fidObserver.observe({ entryTypes: ['first-input'] });
      } catch (e) {
        // Silently fail if not supported
      }

      // Mark as initialized
      (window as any)['web-vital'] = true;
    };

    // Track navigation timing
    const trackNavigationTiming = () => {
      if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const ttfb = timing.responseStart - timing.navigationStart;
        const domComplete = timing.domComplete - timing.navigationStart;
        const loadComplete = timing.loadEventEnd - timing.navigationStart;
        
        console.log('Performance Metrics:', {
          ttfb: `${ttfb}ms`,
          domComplete: `${domComplete}ms`,
          loadComplete: `${loadComplete}ms`
        });
      }
    };

    // Run tracking after page load
    if (document.readyState === 'complete') {
      trackWebVitals();
      trackNavigationTiming();
    } else {
      window.addEventListener('load', () => {
        setTimeout(() => {
          trackWebVitals();
          trackNavigationTiming();
        }, 100);
      });
    }

    // Cleanup function
    return () => {
      // Observers are automatically cleaned up when component unmounts
    };
  }, []);
}

// Hook to optimize resource loading
export function useResourceOptimization() {
  useEffect(() => {
    // Prefetch critical resources on idle
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(() => {
        // Prefetch next likely pages
        const criticalPages = ['/about', '/services', '/contact'];
        criticalPages.forEach(page => {
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.href = page;
          document.head.appendChild(link);
        });
      });
    }

    // Optimize image loading with Intersection Observer
    const images = document.querySelectorAll('img[data-src]');
    if (images.length > 0 && 'IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.getAttribute('data-src');
            if (src) {
              img.src = src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      }, {
        rootMargin: '50px'
      });

      images.forEach(img => imageObserver.observe(img));
    }
  }, []);
}
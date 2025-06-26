// Bundle size monitoring utilities
export function logBundleSize(): void {
  if (typeof window !== 'undefined' && 'performance' in window) {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    if (navigation) {
      const totalSize = navigation.transferSize || 0;
      const jsSize = Array.from(document.querySelectorAll('script[src]'))
        .reduce((total, script) => {
          const entry = performance.getEntriesByName((script as HTMLScriptElement).src)[0];
          return total + (entry?.transferSize || 0);
        }, 0);
        
      const cssSize = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
        .reduce((total, link) => {
          const entry = performance.getEntriesByName((link as HTMLLinkElement).href)[0];
          return total + (entry?.transferSize || 0);
        }, 0);

      console.log('Bundle Analysis:', {
        totalPage: `${(totalSize / 1024).toFixed(2)} KB`,
        javascript: `${(jsSize / 1024).toFixed(2)} KB`,
        css: `${(cssSize / 1024).toFixed(2)} KB`,
        timestamp: new Date().toISOString()
      });
    }
  }
}

// Monitor largest bundle chunks
export function monitorLargestChunks(): void {
  if (typeof window !== 'undefined' && 'performance' in window) {
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    
    const sortedResources = resources
      .filter(resource => resource.name.includes('.js') || resource.name.includes('.css'))
      .sort((a, b) => (b.transferSize || 0) - (a.transferSize || 0))
      .slice(0, 10);

    console.log('Largest Chunks:', sortedResources.map(resource => ({
      name: resource.name.split('/').pop(),
      size: `${((resource.transferSize || 0) / 1024).toFixed(2)} KB`,
      type: resource.name.includes('.js') ? 'JavaScript' : 'CSS'
    })));
  }
}
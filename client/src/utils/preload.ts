// Preload critical resources to improve performance
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to preload image: ${src}`));
    img.src = src;
  });
}

export function preloadCriticalImages(imageSrcs: string[]): Promise<void[]> {
  return Promise.all(imageSrcs.map(preloadImage));
}

// Preload fonts
export function preloadFont(fontUrl: string): void {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'font';
  link.type = 'font/woff2';
  link.crossOrigin = 'anonymous';
  link.href = fontUrl;
  document.head.appendChild(link);
}

// Preload critical CSS
export function preloadCSS(cssUrl: string): void {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'style';
  link.href = cssUrl;
  document.head.appendChild(link);
}

// Resource hints for DNS prefetch and preconnect
export function addResourceHint(url: string, rel: 'dns-prefetch' | 'preconnect'): void {
  const link = document.createElement('link');
  link.rel = rel;
  link.href = url;
  document.head.appendChild(link);
}

// Initialize performance optimizations
export function initPerformanceOptimizations(): void {
  // Add resource hints for external services
  addResourceHint('https://fonts.googleapis.com', 'preconnect');
  addResourceHint('https://fonts.gstatic.com', 'preconnect');
  addResourceHint('https://www.googletagmanager.com', 'dns-prefetch');
  addResourceHint('https://www.google-analytics.com', 'dns-prefetch');
}
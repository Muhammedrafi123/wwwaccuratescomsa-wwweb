// Comprehensive performance optimizations for production builds
export function optimizeImages(): void {
  // Convert large PNG images to WebP for better compression
  const images = document.querySelectorAll('img[src*=".png"], img[src*=".jpg"], img[src*=".jpeg"]');
  
  if ('WebP' in window && CSS.supports('(background-image: url("data:image/webp;base64,UklGRh4AAABXRUJQVlA4IBYAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA="))')) {
    images.forEach((img) => {
      const originalSrc = (img as HTMLImageElement).src;
      
      // Check if WebP version exists
      const webpSrc = originalSrc.replace(/\.(png|jpg|jpeg)$/i, '.webp');
      
      const testImg = new Image();
      testImg.onload = () => {
        (img as HTMLImageElement).src = webpSrc;
      };
      testImg.onerror = () => {
        // Keep original format if WebP doesn't exist
      };
      testImg.src = webpSrc;
    });
  }
}

export function enableImageLazyLoading(): void {
  // Native lazy loading for images
  const images = document.querySelectorAll('img:not([loading])');
  images.forEach((img) => {
    (img as HTMLImageElement).loading = 'lazy';
    (img as HTMLImageElement).decoding = 'async';
  });
}

export function optimizeFonts(): void {
  // Preload critical fonts
  const criticalFonts = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
  ];
  
  criticalFonts.forEach(fontUrl => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = fontUrl;
    link.onload = function() {
      this.onload = null;
      this.rel = 'stylesheet';
    };
    document.head.appendChild(link);
  });
}

export function enableServiceWorker(): void {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(() => {
          console.log('Service Worker registered for caching');
        })
        .catch(() => {
          // Silently fail if SW registration fails
        });
    });
  }
}

export function optimizeScrolling(): void {
  // Optimize scroll performance
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Debounce scroll events
  let scrollTimeout: number;
  const originalScrollHandler = window.onscroll;
  
  window.onscroll = function(e) {
    clearTimeout(scrollTimeout);
    scrollTimeout = window.setTimeout(() => {
      if (originalScrollHandler) {
        originalScrollHandler.call(this, e);
      }
    }, 16); // ~60fps
  };
}

export function prefetchCriticalPages(): void {
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(() => {
      const criticalRoutes = ['/about', '/services', '/contact', '/solutions'];
      
      criticalRoutes.forEach(route => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = route;
        document.head.appendChild(link);
      });
    });
  }
}

export function reduceMainThreadWork(): void {
  // Move heavy operations to Web Workers when possible
  if ('Worker' in window) {
    // Example: Move analytics processing to worker
    const analyticsWorker = new Worker(
      URL.createObjectURL(
        new Blob([`
          self.onmessage = function(e) {
            // Process analytics data without blocking main thread
            const processedData = e.data.map(item => ({
              ...item,
              timestamp: Date.now()
            }));
            self.postMessage(processedData);
          };
        `], { type: 'application/javascript' })
      )
    );
    
    (window as any).analyticsWorker = analyticsWorker;
  }
}

export function optimizeRender(): void {
  // Use requestAnimationFrame for smooth animations
  const animations = document.querySelectorAll('[data-animate]');
  
  animations.forEach(element => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            entry.target.classList.add('animate-in');
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(element);
  });
}

// Main performance optimization function
export function initAllPerformanceOptimizations(): void {
  // Run immediately
  optimizeFonts();
  enableImageLazyLoading();
  optimizeScrolling();
  
  // Run when page is loaded
  window.addEventListener('load', () => {
    optimizeImages();
    prefetchCriticalPages();
    reduceMainThreadWork();
    optimizeRender();
    enableServiceWorker();
  });
  
  // Run when page is idle
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(() => {
      // Additional optimizations when browser is idle
      console.log('🚀 Performance optimizations completed');
    });
  }
}
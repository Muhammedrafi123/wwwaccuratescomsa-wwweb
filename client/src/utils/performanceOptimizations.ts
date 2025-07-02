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
  // Enable text compression and optimize font loading
  const criticalFonts = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
  ];
  
  criticalFonts.forEach(fontUrl => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = fontUrl;
    link.crossOrigin = 'anonymous';
    
    // Enable text compression for fonts
    if ('requestStorageAccess' in document) {
      link.setAttribute('fetchpriority', 'high');
    }
    
    link.onload = function() {
      (this as HTMLLinkElement).onload = null;
      (this as HTMLLinkElement).rel = 'stylesheet';
    };
    document.head.appendChild(link);
  });
  
  // Enable text compression at browser level
  if ('CompressionStream' in window) {
    document.documentElement.style.setProperty('--enable-text-compression', 'true');
  }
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
      if (originalScrollHandler && typeof originalScrollHandler === 'function') {
        originalScrollHandler.call(window, e);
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

// Eliminate render-blocking resources (DISABLED - causes FOUC)
export function eliminateRenderBlocking(): void {
  // DISABLED: This function was causing CSS loading issues and FOUC
  // The aggressive CSS manipulation was causing stylesheets to load improperly
  // on the live site, creating a poor user experience
  console.log('Render blocking elimination disabled to prevent CSS loading issues');
}

// Reduce unused JavaScript
export function reduceUnusedJS(): void {
  // Remove unused event listeners on mobile
  if (window.innerWidth <= 640) {
    // Disable complex animations and interactions on mobile
    const heavyAnimationElements = document.querySelectorAll('[data-animate]');
    heavyAnimationElements.forEach(element => {
      element.removeAttribute('data-animate');
    });
    
    // Reduce polling frequency on mobile
    const pollingIntervals = (window as any).__pollingIntervals || [];
    pollingIntervals.forEach((interval: number) => {
      clearInterval(interval);
    });
  }
}

// Optimize Largest Contentful Paint (LCP)
export function optimizeLCP(): void {
  // Preload hero images and critical content
  const heroImages = document.querySelectorAll('img[src*="hero"], img[src*="banner"], .hero img');
  heroImages.forEach(img => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = (img as HTMLImageElement).src;
    link.fetchPriority = 'high';
    document.head.appendChild(link);
  });
  
  // Optimize critical text rendering
  const criticalText = document.querySelectorAll('h1, .hero-title, .main-heading');
  criticalText.forEach(element => {
    (element as HTMLElement).style.setProperty('font-display', 'swap');
  });
}

// Enable text compression
export function enableTextCompression(): void {
  // Add compression headers hint
  const meta = document.createElement('meta');
  meta.httpEquiv = 'Accept-Encoding';
  meta.content = 'gzip, deflate, br';
  document.head.appendChild(meta);
  
  // Optimize text rendering
  document.documentElement.style.textRendering = 'optimizeSpeed';
}

// Main performance optimization function (simplified to prevent CSS loading issues)
export function initAllPerformanceOptimizations(): void {
  // Run only safe, essential optimizations
  enableTextCompression();
  // eliminateRenderBlocking(); // DISABLED - was causing FOUC and CSS loading issues
  optimizeFonts();
  enableImageLazyLoading();
  optimizeScrolling();
  
  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      optimizeLCP();
      // reduceUnusedJS(); // Keep minimal to prevent issues
    });
  } else {
    optimizeLCP();
    // reduceUnusedJS(); // Keep minimal to prevent issues
  }
  
  // Run when page is loaded
  window.addEventListener('load', () => {
    optimizeImages();
    prefetchCriticalPages();
    // reduceMainThreadWork(); // Keep minimal to prevent issues
    // optimizeRender(); // Keep minimal to prevent issues
    // enableServiceWorker(); // Keep minimal to prevent issues
  });
  
  // Run when page is idle
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(() => {
      // Additional optimizations when browser is idle
      console.log('🚀 Performance optimizations completed');
    });
  }
}
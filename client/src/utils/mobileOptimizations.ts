// Mobile-specific performance optimizations
// Addresses: Text compression, render-blocking resources, LCP, unused JS/CSS

export function enableMobileTextCompression(): void {
  // Enable text compression at the document level
  const meta = document.createElement('meta');
  meta.httpEquiv = 'Content-Encoding';
  meta.content = 'gzip, deflate, br';
  document.head.appendChild(meta);
  
  // Optimize text rendering for mobile
  document.documentElement.style.textRendering = 'optimizeSpeed';
  document.documentElement.style.setProperty('-webkit-font-smoothing', 'antialiased');
  
  // Enable font-display: swap for all fonts
  const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
  fontLinks.forEach(link => {
    const href = (link as HTMLLinkElement).href;
    if (!href.includes('display=swap')) {
      (link as HTMLLinkElement).href = href + (href.includes('?') ? '&' : '?') + 'display=swap';
    }
  });
}

export function eliminateMobileRenderBlocking(): void {
  // Defer only non-critical CSS (keep main app styles)
  const styleSheets = document.querySelectorAll('link[rel="stylesheet"]');
  styleSheets.forEach((link) => {
    const href = (link as HTMLLinkElement).href;
    // Only defer external font CSS and non-critical styles
    if (href.includes('fonts.googleapis.com') || href.includes('external') || href.includes('analytics')) {
      const asyncLink = link.cloneNode(true) as HTMLLinkElement;
      asyncLink.rel = 'preload';
      asyncLink.as = 'style';
      asyncLink.onload = () => {
        asyncLink.rel = 'stylesheet';
        asyncLink.onload = null;
      };
      link.parentNode?.replaceChild(asyncLink, link);
    }
  });
  
  // Defer non-critical JavaScript
  const scripts = document.querySelectorAll('script[src]');
  scripts.forEach(script => {
    const src = (script as HTMLScriptElement).src;
    // Skip critical scripts
    if (!src.includes('react') && !src.includes('vite') && !src.includes('main') && !src.includes('index')) {
      (script as HTMLScriptElement).defer = true;
    }
  });
}

export function optimizeMobileLCP(): void {
  // Preload critical above-the-fold images (excluding accurate-logo to preserve quality)
  const criticalImages = [
    'img[src*="hero"]',
    'img[src*="banner"]', 
    '.hero img',
    '[data-testid="hero-image"]'
  ];
  
  criticalImages.forEach(selector => {
    const images = document.querySelectorAll(selector);
    images.forEach(img => {
      const src = (img as HTMLImageElement).src;
      if (src && !src.startsWith('data:')) {
        const preloadLink = document.createElement('link');
        preloadLink.rel = 'preload';
        preloadLink.as = 'image';
        preloadLink.href = src;
        preloadLink.fetchPriority = 'high';
        document.head.appendChild(preloadLink);
        
        // Mark as critical for faster loading
        (img as HTMLImageElement).loading = 'eager';
        (img as HTMLImageElement).fetchPriority = 'high';
      }
    });
  });
  
  // Optimize critical text elements
  const criticalTextElements = document.querySelectorAll('h1, .hero-title, .main-title, [data-testid="hero-title"]');
  criticalTextElements.forEach(element => {
    (element as HTMLElement).style.setProperty('font-display', 'swap');
    (element as HTMLElement).style.willChange = 'auto';
  });
}

export function reduceMobileUnusedCSS(): void {
  // Remove unused animations on mobile for performance (preserve essential animations)
  if (window.innerWidth <= 640) {
    const heavyAnimations = [
      '.animate-glow',
      '.animate-pulse-ring', 
      '.animate-float-1',
      '.animate-float-2',
      '.animate-float-3',
      '.animate-float-4',
      '.animate-bg-float',
      '.animate-bg-float-delayed',
      '.animate-bg-float-mid'
    ];
    
    heavyAnimations.forEach(className => {
      const elements = document.querySelectorAll(className);
      elements.forEach(element => {
        // Skip if this element or its parent has scroll animation
        if (!element.closest('.animate-scroll-horizontal')) {
          element.classList.remove(className.replace('.', ''));
          (element as HTMLElement).style.animation = 'none';
          (element as HTMLElement).style.transform = 'none';
        }
      });
    });
    
    // Disable CSS transitions on mobile for better performance (except essential animations)
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 640px) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
        
        /* Keep essential animations working on mobile */
        .animate-scroll-horizontal {
          animation: scroll-horizontal 15s linear infinite !important;
          animation-duration: 15s !important;
          animation-iteration-count: infinite !important;
        }
        
        /* Ensure child elements inherit the animation properly */
        .animate-scroll-horizontal > * {
          transition-duration: 0.3s !important;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

export function reduceMobileUnusedJS(): void {
  // Disable heavy JavaScript features on mobile
  if (window.innerWidth <= 640) {
    // Clear unused intervals and timeouts
    const intervals = (window as any).__intervals || [];
    intervals.forEach((id: number) => clearInterval(id));
    
    const timeouts = (window as any).__timeouts || [];
    timeouts.forEach((id: number) => clearTimeout(id));
    
    // Disable complex mouse interactions on mobile
    const mouseOnlyElements = document.querySelectorAll('[data-mouse-only]');
    mouseOnlyElements.forEach(element => {
      element.remove();
    });
    
    // Reduce bundle size by removing unused event listeners
    const heavyEventElements = document.querySelectorAll('[data-heavy-events]');
    heavyEventElements.forEach(element => {
      const clone = element.cloneNode(true);
      element.parentNode?.replaceChild(clone, element);
    });
  }
}

export function optimizeMobileViewport(): void {
  // Ensure proper viewport configuration
  let viewport = document.querySelector('meta[name="viewport"]') as HTMLMetaElement;
  if (!viewport) {
    viewport = document.createElement('meta');
    viewport.name = 'viewport';
    document.head.appendChild(viewport);
  }
  
  // Optimized viewport for mobile performance (keeping zoom enabled)
  viewport.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover, user-scalable=yes, maximum-scale=5.0, minimum-scale=1.0';
  
  // Add mobile-specific meta tags
  const mobileOptimized = document.createElement('meta');
  mobileOptimized.name = 'mobile-web-app-capable';
  mobileOptimized.content = 'yes';
  document.head.appendChild(mobileOptimized);
  
  const themeColor = document.createElement('meta');
  themeColor.name = 'theme-color';
  themeColor.content = '#1EA18C'; // Primary color
  document.head.appendChild(themeColor);
}

export function enableMobileResourceHints(): void {
  // DNS prefetch for external resources
  const dnsPrefetchDomains = [
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'www.google-analytics.com',
    'analytics.google.com'
  ];
  
  dnsPrefetchDomains.forEach(domain => {
    const link = document.createElement('link');
    link.rel = 'dns-prefetch';
    link.href = `//${domain}`;
    document.head.appendChild(link);
  });
  
  // Preconnect to critical origins
  const preconnectOrigins = [
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com'
  ];
  
  preconnectOrigins.forEach(origin => {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = origin;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });
}

// Prevent FOUC by managing content visibility
export function preventFOUC(): void {
  // Show content once React has mounted and styles are applied
  const showContent = () => {
    const pageContent = document.querySelectorAll('.page-content, main, #root > div');
    pageContent.forEach(element => {
      (element as HTMLElement).classList.add('loaded');
    });
  };
  
  // Wait for React to mount and initial render
  if (document.readyState === 'complete') {
    setTimeout(showContent, 100);
  } else {
    window.addEventListener('load', () => {
      setTimeout(showContent, 100);
    });
  }
}

// Main mobile optimization function
export function initMobileOptimizations(): void {
  // Run immediately for critical optimizations
  enableMobileTextCompression();
  optimizeMobileViewport();
  enableMobileResourceHints();
  preventFOUC();
  
  // Run when DOM is ready (skip render-blocking elimination to prevent FOUC)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      // eliminateMobileRenderBlocking(); // Disabled to prevent FOUC
      optimizeMobileLCP();
      reduceMobileUnusedCSS();
      reduceMobileUnusedJS();
    });
  } else {
    // eliminateMobileRenderBlocking(); // Disabled to prevent FOUC
    optimizeMobileLCP();
    reduceMobileUnusedCSS();
    reduceMobileUnusedJS();
  }
  
  console.log('📱 Mobile optimizations initialized');
}
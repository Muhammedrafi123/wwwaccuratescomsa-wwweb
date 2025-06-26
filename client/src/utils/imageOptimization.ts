// Smart image optimization utilities
export interface ImageConfig {
  src: string;
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'avif' | 'auto';
  sizes?: string;
  loading?: 'lazy' | 'eager';
}

export function generateOptimizedImageUrl(config: ImageConfig): string {
  const { src, width, height, quality = 80, format = 'auto' } = config;
  
  // For development, return original image
  if (import.meta.env.DEV) {
    return src;
  }
  
  // Check if modern formats are supported
  const supportsWebP = checkWebPSupport();
  const supportsAvif = checkAvifSupport();
  
  let optimizedSrc = src;
  
  // Apply format optimization
  if (format === 'auto') {
    if (supportsAvif && src.includes('.png') || src.includes('.jpg')) {
      optimizedSrc = src.replace(/\.(png|jpg|jpeg)$/i, '.avif');
    } else if (supportsWebP && src.includes('.png') || src.includes('.jpg')) {
      optimizedSrc = src.replace(/\.(png|jpg|jpeg)$/i, '.webp');
    }
  }
  
  return optimizedSrc;
}

function checkWebPSupport(): boolean {
  if (typeof window === 'undefined') return false;
  
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  
  return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
}

function checkAvifSupport(): boolean {
  if (typeof window === 'undefined') return false;
  
  const avif = new Image();
  avif.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
  
  return new Promise(resolve => {
    avif.onload = () => resolve(true);
    avif.onerror = () => resolve(false);
  }).then(() => true).catch(() => false) as unknown as boolean;
}

export function createResponsiveImageSizes(): string {
  return '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw';
}

export function preloadCriticalImages(images: string[]): void {
  images.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
}

// Reduce image quality for non-critical images
export function createLowQualityPlaceholder(src: string): string {
  // Generate a low-quality placeholder SVG
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23a1a1aa'%3ELoading...%3C/text%3E%3C/svg%3E`;
}

// Optimize client logos and other repetitive images
export function optimizeClientLogos(): void {
  const logos = document.querySelectorAll('img[src*="client"], img[src*="logo"]');
  
  logos.forEach((img) => {
    const element = img as HTMLImageElement;
    
    // Add loading optimization
    element.loading = 'lazy';
    element.decoding = 'async';
    
    // Set explicit dimensions to prevent layout shift
    if (!element.width && !element.height) {
      element.style.width = '150px';
      element.style.height = 'auto';
    }
    
    // Add intersection observer for fade-in effect
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          img.style.opacity = '1';
          img.style.transition = 'opacity 0.3s ease-in-out';
          observer.unobserve(img);
        }
      });
    });
    
    element.style.opacity = '0';
    observer.observe(element);
  });
}

// Smart image resizing based on device pixel ratio
export function getOptimalImageSize(baseWidth: number, baseHeight: number): { width: number; height: number } {
  const dpr = window.devicePixelRatio || 1;
  
  // Limit maximum device pixel ratio to prevent excessive scaling
  const limitedDpr = Math.min(dpr, 2);
  
  return {
    width: Math.round(baseWidth * limitedDpr),
    height: Math.round(baseHeight * limitedDpr)
  };
}

// Initialize all image optimizations
export function initImageOptimizations(): void {
  // Preload critical images (logo, hero images)
  const criticalImages = [
    '/assets/accurate-logo.png'
  ];
  
  preloadCriticalImages(criticalImages);
  
  // Optimize existing images on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', optimizeClientLogos);
  } else {
    optimizeClientLogos();
  }
  
  // Set up image optimization for dynamically loaded content
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as Element;
          const images = element.querySelectorAll('img');
          if (images.length > 0) {
            setTimeout(optimizeClientLogos, 100);
          }
        }
      });
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}
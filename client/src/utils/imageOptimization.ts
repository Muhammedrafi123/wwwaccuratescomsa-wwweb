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

// Convert large images to base64 data URLs with compression
export function compressImage(file: File, maxWidth: number = 800, quality: number = 0.8): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const img = new Image();
    
    img.onload = () => {
      // Calculate new dimensions
      const { width, height } = img;
      const ratio = Math.min(maxWidth / width, maxWidth / height);
      const newWidth = width * ratio;
      const newHeight = height * ratio;
      
      canvas.width = newWidth;
      canvas.height = newHeight;
      
      // Draw compressed image
      ctx.drawImage(img, 0, 0, newWidth, newHeight);
      
      // Convert to compressed format
      const compressedDataUrl = canvas.toDataURL('image/webp', quality);
      resolve(compressedDataUrl);
    };
    
    img.src = URL.createObjectURL(file);
  });
}

// Smart image loading with format detection
export function createOptimizedImageElement(src: string, alt: string, className?: string): HTMLPictureElement {
  const picture = document.createElement('picture');
  
  // Try WebP first
  const webpSource = document.createElement('source');
  webpSource.type = 'image/webp';
  webpSource.srcset = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  
  // Fallback to original
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  if (className) img.className = className;
  
  picture.appendChild(webpSource);
  picture.appendChild(img);
  
  return picture;
}

// Reduce file size of large images on the client side
export function optimizeLargeImages(): void {
  const images = document.querySelectorAll('img[src*="accurate-logo"], img[src*="odoo%20home"], img[src*="1750966"]');
  
  images.forEach(async (imgElement) => {
    const img = imgElement as HTMLImageElement;
    const originalSrc = img.src;
    
    try {
      // Create a canvas to compress the image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      
      const tempImg = new Image();
      tempImg.crossOrigin = 'anonymous';
      
      tempImg.onload = () => {
        // Reduce size for large images
        const maxWidth = 400;
        const { width, height } = tempImg;
        const ratio = Math.min(maxWidth / width, maxWidth / height);
        
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        
        ctx.drawImage(tempImg, 0, 0, canvas.width, canvas.height);
        
        // Convert to WebP with compression
        const compressedDataUrl = canvas.toDataURL('image/webp', 0.7);
        
        // Replace the original image
        img.src = compressedDataUrl;
        img.style.transition = 'opacity 0.3s ease';
        img.style.opacity = '1';
      };
      
      tempImg.src = originalSrc;
    } catch (error) {
      console.log('Image optimization skipped for:', originalSrc);
    }
  });
}

// Initialize all image optimizations
export function initImageOptimizations(): void {
  // Don't preload heavy images, let them load on demand
  const criticalImages: string[] = [];
  
  preloadCriticalImages(criticalImages);
  
  // Optimize existing images on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      optimizeClientLogos();
      optimizeLargeImages();
    });
  } else {
    optimizeClientLogos();
    optimizeLargeImages();
  }
  
  // Set up image optimization for dynamically loaded content
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as Element;
          const images = element.querySelectorAll('img');
          if (images.length > 0) {
            setTimeout(() => {
              optimizeClientLogos();
              optimizeLargeImages();
            }, 100);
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
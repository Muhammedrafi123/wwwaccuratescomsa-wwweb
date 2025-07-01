// Direct image compression for performance optimization
export function compressImageOnCanvas(
  imageSrc: string, 
  maxWidth: number = 400, 
  quality: number = 0.7
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('Canvas context not available'));
        return;
      }
      
      // Calculate optimal dimensions
      const { width, height } = img;
      const ratio = Math.min(maxWidth / width, maxWidth / height);
      
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      
      // Draw and compress
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      // Try WebP first, fallback to JPEG
      let compressedDataUrl: string;
      try {
        compressedDataUrl = canvas.toDataURL('image/webp', quality);
        // Check if WebP is actually supported
        if (!compressedDataUrl.startsWith('data:image/webp')) {
          compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        }
      } catch {
        compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
      }
      
      resolve(compressedDataUrl);
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageSrc;
  });
}

// Optimize specific problematic images identified in performance report
export function optimizeHeavyImages(): void {
  // Target the specific images causing performance issues (excluding accurate-logo for quality)
  const heavyImageSelectors = [
    'img[src*="odoo%20home"]', 
    'img[src*="1750966"]',
    'img[src*="carousel_slide"]'
  ];
  
  heavyImageSelectors.forEach(selector => {
    const images = document.querySelectorAll(selector);
    
    images.forEach(async (imgElement) => {
      const img = imgElement as HTMLImageElement;
      const originalSrc = img.src;
      const originalOpacity = img.style.opacity;
      
      // Skip if already optimized
      if (originalSrc.startsWith('data:image/')) return;
      
      try {
        // Show loading state
        img.style.opacity = '0.5';
        
        // More aggressive compression for mobile performance
        const isMobile = window.innerWidth <= 640;
        const maxWidth = isMobile ? 200 : 400;
        const quality = isMobile ? 0.6 : 0.75;
        
        // Compress the image
        const compressedSrc = await compressImageOnCanvas(originalSrc, maxWidth, quality);
        
        // Apply the optimized version
        img.src = compressedSrc;
        img.style.opacity = originalOpacity || '1';
        img.style.transition = 'opacity 0.3s ease';
        
        // Add mobile-specific optimizations
        if (isMobile) {
          img.style.willChange = 'auto'; // Prevent unnecessary layer creation
          img.style.backfaceVisibility = 'hidden'; // Improve rendering
        }
        
        console.log(`Optimized image: ${originalSrc} -> compressed data URL`);
      } catch (error) {
        // Restore original on error
        img.style.opacity = originalOpacity || '1';
        console.log(`Image optimization failed for: ${originalSrc}`, error);
      }
    });
  });
}

// Optimize Accurate logo specifically for crisp rendering
export function optimizeAccurateLogo(): void {
  const logoImages = document.querySelectorAll('img[src*="accurate-logo"]');
  
  logoImages.forEach((imgElement) => {
    const img = imgElement as HTMLImageElement;
    
    // Ensure crisp rendering for the logo
    img.style.imageRendering = 'crisp-edges';
    img.style.imageRendering = '-webkit-optimize-contrast';
    img.style.imageRendering = 'pixelated';
    img.style.setProperty('-ms-interpolation-mode', 'nearest-neighbor');
    
    // Prevent compression artifacts
    img.style.transform = 'translateZ(0)'; // Force hardware acceleration
    img.style.backfaceVisibility = 'hidden';
    img.style.perspective = '1000px';
    
    // Preserve original Tailwind dimensions: h-24 w-auto
    img.style.height = '6rem'; // h-24 = 96px = 6rem
    img.style.width = 'auto';
    img.style.maxWidth = 'none';
    
    // High quality scaling
    img.style.objectFit = 'contain';
    img.style.objectPosition = 'center';
    
    // Remove any blur filters that might be applied
    img.style.filter = 'none';
    img.style.webkitFilter = 'none';
    
    console.log('Optimized Accurate logo for crisp rendering');
  });
}

// Initialize optimization when DOM is ready
export function initImageCompression(): void {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      optimizeHeavyImages();
      optimizeAccurateLogo();
    });
  } else {
    optimizeHeavyImages();
    optimizeAccurateLogo();
  }
  
  // Watch for new images
  const observer = new MutationObserver(() => {
    setTimeout(() => {
      optimizeHeavyImages();
      optimizeAccurateLogo();
    }, 500);
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}
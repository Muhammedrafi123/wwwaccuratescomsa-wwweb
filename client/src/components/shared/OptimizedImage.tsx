import { useState, useRef, useEffect } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export function OptimizedImage({ 
  src, 
  alt, 
  className = '', 
  width,
  height,
  priority = false,
  sizes = '100vw',
  onLoad,
  onError 
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  // Generate optimized image URLs
  const getOptimizedSources = (originalSrc: string) => {
    const baseName = originalSrc.replace(/\.[^/.]+$/, "");
    const extension = originalSrc.split('.').pop()?.toLowerCase();
    
    // Only optimize common formats
    if (!['jpg', 'jpeg', 'png'].includes(extension || '')) {
      return { webp: null, avif: null, original: originalSrc };
    }

    return {
      avif: `${baseName}.avif`,
      webp: `${baseName}.webp`, 
      original: originalSrc
    };
  };

  useEffect(() => {
    if (priority) return; // Skip intersection observer for priority images

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const sources = getOptimizedSources(src);
  const placeholder = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width || 400}' height='${height || 300}'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3C/svg%3E`;

  if (!isInView) {
    return (
      <div 
        ref={imgRef}
        className={`bg-gray-100 ${className}`}
        style={{ width, height }}
        aria-label={`Loading ${alt}`}
      />
    );
  }

  return (
    <picture className={className}>
      {sources.avif && (
        <source 
          srcSet={sources.avif} 
          type="image/avif" 
          sizes={sizes}
        />
      )}
      {sources.webp && (
        <source 
          srcSet={sources.webp} 
          type="image/webp" 
          sizes={sizes}
        />
      )}
      <img
        src={hasError ? placeholder : sources.original}
        alt={alt}
        title=""
        width={width}
        height={height}
        className={`transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={handleLoad}
        onError={handleError}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectFit: 'cover' }}
      />
    </picture>
  );
}

// Hook for detecting modern format support
export function useModernImageSupport() {
  const [supports, setSupports] = useState({
    webp: false,
    avif: false
  });

  useEffect(() => {
    const checkWebP = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };

    const checkAVIF = async () => {
      const avif = new Image();
      return new Promise<boolean>((resolve) => {
        avif.onload = () => resolve(true);
        avif.onerror = () => resolve(false);
        avif.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
      });
    };

    setSupports({
      webp: checkWebP(),
      avif: false // Will be set asynchronously
    });

    checkAVIF().then(result => {
      setSupports(prev => ({ ...prev, avif: result }));
    });
  }, []);

  return supports;
}
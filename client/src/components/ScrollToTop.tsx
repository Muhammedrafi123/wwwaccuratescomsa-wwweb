import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.pageYOffset;
      if (scrolled > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Check initial scroll position
    toggleVisibility();
    
    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Enhanced scroll to top with visual feedback and smooth animation
  const scrollToTop = () => {
    setIsScrolling(true);
    
    // Get current scroll position
    const startPosition = window.pageYOffset;
    const targetPosition = 0;
    const distance = startPosition - targetPosition;
    const duration = Math.min(1000, Math.max(500, distance / 2)); // Dynamic duration based on distance
    let start = 0;
    
    // Easing function for smooth animation
    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    };
    
    // Custom animation frame function
    const animation = (currentTime: number) => {
      if (start === 0) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // Apply easing to progress
      const easedProgress = easeInOutCubic(progress);
      
      // Calculate current position
      const currentPosition = startPosition - (distance * easedProgress);
      
      // Apply scroll position
      window.scrollTo(0, currentPosition);
      
      // Continue animation if not complete
      if (progress < 1) {
        requestAnimationFrame(animation);
      } else {
        setIsScrolling(false);
      }
    };
    
    // Start the animation
    requestAnimationFrame(animation);
    
    // Fallback for browsers that don't support smooth scrolling
    if (!window.requestAnimationFrame) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      setTimeout(() => setIsScrolling(false), duration);
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-[5.5rem] right-6 z-[9999] bg-[#1EA18C] hover:bg-[#1EA18C]/90 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#1EA18C] focus:ring-offset-2 animate-in slide-in-from-bottom-2 fade-in duration-300 ${
        isScrolling 
          ? 'animate-pulse scale-95 shadow-xl ring-2 ring-[#1EA18C]/30 ring-offset-2' 
          : 'hover:shadow-xl'
      }`}
      aria-label="Scroll to top"
      disabled={isScrolling}
      style={{ 
        minWidth: '56px',
        minHeight: '56px',
        transform: isScrolling ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all 0.3s ease-in-out'
      }}
    >
      <ChevronUp className={`h-6 w-6 transition-all duration-300 ${
        isScrolling 
          ? 'animate-bounce scale-110' 
          : 'group-hover:translate-y-[-2px]'
      }`} />
    </button>
  );
}
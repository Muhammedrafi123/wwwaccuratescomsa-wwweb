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

  // Enhanced scroll to top with visual feedback
  const scrollToTop = () => {
    setIsScrolling(true);
    
    // Smooth scroll with enhanced animation
    const scrollStep = -window.scrollY / (500 / 15);
    
    const scrollInterval = setInterval(() => {
      if (window.scrollY !== 0) {
        window.scrollBy(0, scrollStep);
      } else {
        clearInterval(scrollInterval);
        setIsScrolling(false);
      }
    }, 15);
    
    // Fallback smooth scroll for modern browsers
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    // Reset scrolling state after animation
    setTimeout(() => {
      setIsScrolling(false);
    }, 1000);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-[5.5rem] right-6 z-[9999] bg-[#1EA18C] hover:bg-[#1EA18C]/90 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#1EA18C] focus:ring-offset-2 animate-in slide-in-from-bottom-2 fade-in duration-300 ${isScrolling ? 'animate-pulse scale-95' : ''}`}
      aria-label="Scroll to top"
      disabled={isScrolling}
      style={{ 
        minWidth: '56px',
        minHeight: '56px'
      }}
    >
      <ChevronUp className={`h-6 w-6 transition-transform duration-300 ${isScrolling ? 'animate-bounce' : ''}`} />
    </button>
  );
}
import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.pageYOffset;
      console.log('Scroll position:', scrolled); // Debug log
      if (scrolled > 200) { // Reduced threshold for easier testing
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

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Always render for debugging - remove the conditional return
  console.log('ScrollToTop rendered, isVisible:', isVisible);

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-20 z-[9999] bg-[#1EA18C] hover:bg-[#1EA18C]/90 text-white p-3 rounded-full shadow-xl border-2 border-white transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#1EA18C] focus:ring-offset-2"
      aria-label="Scroll to top"
      style={{ 
        display: 'block',
        minWidth: '48px',
        minHeight: '48px',
        opacity: isVisible ? '1' : '0.7'
      }}
    >
      <ChevronUp className="h-5 w-5" />
    </button>
  );
}
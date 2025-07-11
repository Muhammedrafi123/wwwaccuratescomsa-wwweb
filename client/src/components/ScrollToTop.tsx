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

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-[5.5rem] right-6 z-[9999] bg-[#1EA18C] hover:bg-[#1EA18C]/90 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#1EA18C] focus:ring-offset-2 animate-in slide-in-from-bottom-2 fade-in duration-300"
      aria-label="Scroll to top"
      style={{ 
        minWidth: '56px',
        minHeight: '56px'
      }}
    >
      <ChevronUp className="h-6 w-6" />
    </button>
  );
}
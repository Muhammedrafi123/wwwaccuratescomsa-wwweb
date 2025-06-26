import { useEffect } from 'react';

// Critical CSS for above-the-fold content
const criticalCSS = `
  /* Critical header styles */
  header { 
    position: sticky; 
    top: 0; 
    z-index: 50; 
    background: white; 
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }
  
  /* Critical hero section styles */
  .hero-section { 
    min-height: 60vh; 
    display: flex; 
    align-items: center; 
    background: linear-gradient(135deg, #1EA18C 0%, #714B67 100%);
  }
  
  /* Critical typography */
  .hero-title { 
    font-size: clamp(2rem, 5vw, 4rem); 
    font-weight: 900; 
    line-height: 1.1; 
    color: white;
  }
  
  /* Critical layout */
  .container { 
    max-width: 1200px; 
    margin: 0 auto; 
    padding: 0 1.5rem; 
  }
  
  /* Critical loading states */
  .loading-skeleton { 
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%); 
    background-size: 200% 100%; 
    animation: loading 1.5s infinite; 
  }
  
  @keyframes loading { 
    0% { background-position: 200% 0; } 
    100% { background-position: -200% 0; } 
  }
  
  /* Critical responsive utilities */
  @media (max-width: 768px) {
    .hero-section { min-height: 50vh; }
    .hero-title { font-size: 2rem; }
  }
`;

export function CriticalCSS() {
  useEffect(() => {
    // Inject critical CSS immediately
    const styleElement = document.createElement('style');
    styleElement.textContent = criticalCSS;
    styleElement.setAttribute('data-critical-css', 'true');
    document.head.insertBefore(styleElement, document.head.firstChild);

    // Cleanup
    return () => {
      const criticalStyles = document.querySelector('[data-critical-css]');
      if (criticalStyles) {
        criticalStyles.remove();
      }
    };
  }, []);

  return null;
}
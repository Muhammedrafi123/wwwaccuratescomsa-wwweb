import { useEffect, useState } from 'react';

export default function OdooLoadingAnimation() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      if (Math.random() > 0.95) {
        const newParticle = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY
        };
        setParticles(prev => [...prev, newParticle]);
        
        setTimeout(() => {
          setParticles(prev => prev.filter(p => p.id !== newParticle.id));
        }, 1000);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background animated circles */}
      <div className="absolute top-[10%] left-[10%] w-48 h-48 rounded-full bg-gradient-to-br from-purple-200/30 to-purple-300/30 animate-bg-float"></div>
      <div className="absolute top-[70%] right-[10%] w-36 h-36 rounded-full bg-gradient-to-br from-purple-200/30 to-purple-300/30 animate-bg-float-delayed"></div>
      <div className="absolute top-[30%] right-[30%] w-24 h-24 rounded-full bg-gradient-to-br from-purple-200/30 to-purple-300/30 animate-bg-float-mid"></div>

      {/* Mouse trail particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed w-1 h-1 bg-purple-600 rounded-full pointer-events-none z-50 animate-trail-particle"
          style={{ left: particle.x, top: particle.y }}
        />
      ))}

      <div className="text-center relative">
        <div className="flex items-center justify-center mb-10 relative p-10">
          {/* Main Odoo Logo */}
          <div className="flex items-center">
            {/* First O with animations - Official Odoo Purple */}
            <div className="relative text-8xl md:text-9xl font-bold mx-4 text-[#714B67] hover:animate-bounce">
              o
              {/* Glow effect */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-[#714B67]/20 rounded-full animate-glow"></div>
              {/* Pulse effect */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-[#714B67]/20 rounded-full animate-pulse-ring"></div>
              {/* Loading ring - progressive circular loading */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#714B67"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="251"
                    strokeDashoffset="251"
                    className="animate-loading-progress"
                  />
                </svg>
              </div>
            </div>
            
            {/* Other letters - Official Odoo Gray */}
            <div className="text-8xl md:text-9xl font-bold mx-2 text-[#8C8C8C]">d</div>
            <div className="text-8xl md:text-9xl font-bold mx-2 text-[#8C8C8C]">o</div>
            <div className="text-8xl md:text-9xl font-bold mx-2 text-[#8C8C8C]">o</div>
          </div>

          {/* Floating particles */}
          <div className="absolute top-[20%] left-[10%] w-1.5 h-1.5 bg-[#714B67] rounded-full animate-float-1"></div>
          <div className="absolute top-[80%] left-[20%] w-1.5 h-1.5 bg-[#714B67] rounded-full animate-float-2"></div>
          <div className="absolute top-[30%] right-[10%] w-1.5 h-1.5 bg-[#714B67] rounded-full animate-float-3"></div>
          <div className="absolute bottom-[20%] right-[20%] w-1.5 h-1.5 bg-[#714B67] rounded-full animate-float-4"></div>
        </div>

        {/* Loading text with logo */}
        <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in-out">
          <span className="text-xl md:text-2xl text-[#714B67] font-light tracking-widest">
            Looking for
          </span>
          <img 
            src="/odoo-logo.png" 
            alt="Odoo Logo" 
            className="h-8 md:h-10 w-auto animate-logo-bounce"
          />
          <span className="text-xl md:text-2xl text-[#714B67] font-light tracking-widest">
            ?
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-72 h-1 bg-[#714B67]/20 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#714B67] to-[#8C8C8C] rounded-full animate-progress"></div>
        </div>
      </div>
    </div>
  );
}
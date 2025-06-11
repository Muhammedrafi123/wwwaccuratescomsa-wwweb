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
          {/* Static Odoo Logo */}
          <div className="flex items-center">
            <div className="text-8xl md:text-9xl font-bold mx-4 text-[#714B67]">o</div>
            <div className="text-8xl md:text-9xl font-bold mx-2 text-[#8C8C8C]">d</div>
            <div className="text-8xl md:text-9xl font-bold mx-2 text-[#8C8C8C]">o</div>
            <div className="text-8xl md:text-9xl font-bold mx-2 text-[#8C8C8C]">o</div>
          </div>
        </div>

        {/* Loading text with logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="text-xl md:text-2xl text-[#714B67] font-light tracking-widest">
            Looking for
          </span>
          <img 
            src="/odoo-logo.png" 
            alt="Odoo Logo" 
            className="h-8 md:h-10 w-auto"
          />
          <span className="text-xl md:text-2xl text-[#714B67] font-light tracking-widest">
            ?
          </span>
        </div>

        {/* Static progress bar */}
        <div className="w-72 h-1 bg-[#714B67]/20 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#714B67] to-[#8C8C8C] rounded-full w-full"></div>
        </div>
      </div>
    </div>
  );
}
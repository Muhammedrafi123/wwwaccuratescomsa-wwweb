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

      {/* Centered Odoo Logo */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <img 
          src="/odoo-logo-simple.png" 
          alt="Odoo Logo" 
          className="h-16 md:h-20 w-auto drop-shadow-lg"
          onError={(e) => console.error('Logo failed to load:', e)}
          onLoad={() => console.log('Logo loaded successfully')}
        />
      </div>

    </div>
  );
}
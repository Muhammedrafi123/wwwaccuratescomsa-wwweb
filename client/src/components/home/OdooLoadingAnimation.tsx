import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';

export default function OdooLoadingAnimation() {
  const { language } = useLanguage();
  const [showCTA, setShowCTA] = useState(false);
  const [loadingText, setLoadingText] = useState(language === 'ar' ? 'جاري التحميل...' : 'Loading...');

  useEffect(() => {
    // Create floating particles
    const createParticles = () => {
      const particlesContainer = document.getElementById('particles');
      if (!particlesContainer) return;
      
      const particleCount = 15;
      particlesContainer.innerHTML = ''; // Clear existing particles

      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'odoo-particle';
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        particlesContainer.appendChild(particle);
      }
    };

    // Simulate loading process
    const simulateLoading = () => {
      setTimeout(() => {
        setLoadingText(language === 'ar' ? 'تقريباً جاهز...' : 'Almost ready...');
        
        setTimeout(() => {
          setShowCTA(true);
        }, 3000);
      }, 4000);
    };

    createParticles();
    simulateLoading();
  }, [language]);

  return (
    <div className="relative h-screen bg-gradient-to-br from-teal-600 to-teal-500 flex items-center justify-center overflow-hidden">
      <style dangerouslySetInnerHTML={{
        __html: `
          .odoo-loading-ring {
            animation: odoo-spin 1.5s linear infinite;
          }
          
          .odoo-dot {
            animation: odoo-pulse 1.4s ease-in-out infinite both;
          }
          
          .odoo-dot:nth-child(1) { animation-delay: -0.32s; }
          .odoo-dot:nth-child(2) { animation-delay: -0.16s; }
          .odoo-dot:nth-child(3) { animation-delay: 0s; }
          
          .odoo-progress-fill {
            animation: odoo-progress 3s ease-in-out infinite;
          }
          
          .odoo-particle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            animation: odoo-float 6s ease-in-out infinite;
          }
          
          @keyframes odoo-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes odoo-pulse {
            0%, 80%, 100% {
              transform: scale(0);
              opacity: 0.5;
            }
            40% {
              transform: scale(1);
              opacity: 1;
            }
          }
          
          @keyframes odoo-progress {
            0% { width: 0%; }
            50% { width: 70%; }
            100% { width: 100%; }
          }
          
          @keyframes odoo-float {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
              opacity: 0;
            }
            10% { opacity: 1; }
            90% { opacity: 1; }
            50% {
              transform: translateY(-100px) rotate(180deg);
              opacity: 0.8;
            }
          }
        `
      }} />

      {/* Floating Particles */}
      <div id="particles" className="absolute inset-0 pointer-events-none"></div>

      <div className="text-center relative z-10">
        {!showCTA ? (
          <>
            {/* Odoo Logo Animation */}
            <div className="text-8xl md:text-9xl font-bold text-white mb-8 flex items-center justify-center">
              <span>o</span>
              <span>d</span>
              <div className="relative inline-block w-24 h-24 md:w-32 md:h-32 mx-2">
                <div className="absolute inset-0 border-8 md:border-12 border-white rounded-full bg-transparent"></div>
                <div className="odoo-loading-ring absolute -inset-1.5 border-4 md:border-6 border-white/20 border-t-white rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex space-x-1">
                  <div className="odoo-dot w-2 h-2 bg-white rounded-full"></div>
                  <div className="odoo-dot w-2 h-2 bg-white rounded-full"></div>
                  <div className="odoo-dot w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              <span>o</span>
            </div>

            {/* Loading Text */}
            <div className="text-white text-xl md:text-2xl font-light tracking-wider mb-6 opacity-90">
              {loadingText}
            </div>

            {/* Progress Bar */}
            <div className="w-48 h-1 bg-white/20 rounded-full mx-auto overflow-hidden">
              <div className="odoo-progress-fill h-full bg-gradient-to-r from-white to-blue-100 rounded-full"></div>
            </div>
          </>
        ) : (
          /* Call to Action Section */
          <div className="animate-in fade-in duration-800 slide-in-from-bottom-5">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
              {language === 'ar' ? 'شريك أودو الفضي المعتمد في المملكة العربية السعودية' : 'Certified Odoo Silver Partner in Saudi Arabia'}
            </h2>
            <p className="text-white/90 text-lg md:text-xl mb-4 max-w-2xl mx-auto leading-relaxed px-4 font-medium">
              {language === 'ar' 
                ? 'مكّن عملك بحلول أودو ERP المخصصة المصممة للشركات السعودية، مع التوافق الكامل مع الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك.'
                : 'Empower your business with custom Odoo ERP solutions tailored for Saudi businesses, complete with ZATCA e-invoicing compliance.'
              }
            </p>
            <p className="text-white/80 text-base md:text-lg mb-8 max-w-3xl mx-auto leading-relaxed px-4">
              {language === 'ar' 
                ? 'حوّل عملك مع حلول أودو ERP الشاملة، تتميز بالتوافق مع هيئة الزكاة والضريبة والجمارك الرائد في الصناعة، ودعم اللغة العربية، وخدمات التنفيذ المتخصصة من خبراء أودو الموثوق بهم في المملكة العربية السعودية.'
                : 'Transform your business with our comprehensive Odoo ERP solutions, featuring industry-leading ZATCA compliance, Arabic language support, and expert implementation services from Saudi Arabia\'s trusted Odoo experts.'
              }
            </p>
            
            <Link href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-white to-gray-100 text-teal-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 mb-8 group">
              <span>{language === 'ar' ? 'احجز استشارة مجانية' : 'Schedule Free Consultation'}</span>
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8.012 2.5a.5.5 0 0 1 .353.146l2.5 2.5a.5.5 0 0 1-.353.854H8.5v4.5a.5.5 0 0 1-1 0V6H5.488a.5.5 0 0 1-.353-.854l2.5-2.5A.5.5 0 0 1 8.012 2.5z"/>
                <path d="M10.354 6.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L9.293 6.5H1.5a.5.5 0 0 1 0-1h7.793L6.646 2.854a.5.5 0 1 1 .708-.708l3 3z"/>
              </svg>
            </Link>

            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white/90 text-sm font-medium">
                {language === 'ar' ? '✓ الفوترة الإلكترونية' : '✓ ZATCA E-Invoicing'}
              </span>
              <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white/90 text-sm font-medium">
                {language === 'ar' ? '✓ الدعم العربي' : '✓ Arabic Support'}
              </span>
              <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white/90 text-sm font-medium">
                {language === 'ar' ? '✓ خبرة محلية' : '✓ Local Expertise'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
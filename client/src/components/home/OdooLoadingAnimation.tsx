import odooHomeImagePath from "@assets/odoo home_1750831810745.png";

export default function OdooLoadingAnimation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-white">
      <div className="text-center relative">
        {/* Odoo Home Image */}
        <div className="flex items-center justify-center mb-10 relative">
          <img 
            src={odooHomeImagePath} 
            alt="Odoo ERP System Overview"
            className="w-full max-w-4xl h-auto animate-fade-in"
          />
        </div>

        {/* Loading text */}
        <div className="text-xl md:text-2xl text-[#714B67] font-light tracking-widest mb-8 animate-fade-in-out">
          Looking for <span className="font-semibold animate-logo-bounce inline-block">Odoo</span>?
        </div>

        {/* Progress bar */}
        <div className="w-72 h-1 bg-[#714B67]/20 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#714B67] to-[#8C8C8C] rounded-full animate-progress"></div>
        </div>
      </div>
    </div>
  );
}
export default function OdooLoadingAnimation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8F5F0] to-[#F0F9F5] p-8">
      <div className="text-center relative">
        {/* Main Showcase Card */}
        <div className="bg-white rounded-[20px] shadow-2xl p-12 mb-8 relative max-w-2xl mx-auto">
          {/* Central Laptop with Odoo Logo */}
          <div className="relative flex items-center justify-center mb-4">
            {/* Laptop Base */}
            <div className="relative">
              {/* Laptop Screen */}
              <div className="w-48 h-32 bg-gray-800 rounded-t-lg border-4 border-gray-700 relative overflow-hidden">
                {/* Screen Content - Odoo Logo */}
                <div className="w-full h-full bg-gradient-to-br from-[#714B9D] to-[#8B5FBF] flex items-center justify-center">
                  <div className="text-white text-2xl font-bold tracking-wider">
                    odoo
                  </div>
                  {/* Gear icons */}
                  <div className="absolute top-2 right-2 text-white opacity-70">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9l-5.91 5.91L22 21l-6.91-0.74L12 22l-3.09-6.26L2 15l5.91-5.91L2 3l6.91 0.74L12 2z"/>
                    </svg>
                  </div>
                  <div className="absolute top-4 right-4 text-white opacity-50 text-xs">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9l-5.91 5.91L22 21l-6.91-0.74L12 22l-3.09-6.26L2 15l5.91-5.91L2 3l6.91 0.74L12 2z"/>
                    </svg>
                  </div>
                </div>
              </div>
              {/* Laptop Base */}
              <div className="w-56 h-4 bg-gray-300 rounded-b-xl border-2 border-gray-400 relative">
                <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-gray-500 rounded-full"></div>
              </div>
            </div>

            {/* Hexagonal Icons in Circular Pattern */}
            {/* Top Left - Timer */}
            <div className="absolute -top-8 -left-12 group cursor-pointer transition-transform hover:scale-110">
              <div className="w-16 h-16 bg-white border-2 border-[#E91E63] rounded-xl flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E91E63" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
              </div>
              {/* Connection Line */}
              <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-r-2 border-orange-300 border-dashed transform rotate-45"></div>
            </div>

            {/* Top Right - Target */}
            <div className="absolute -top-8 -right-12 group cursor-pointer transition-transform hover:scale-110">
              <div className="w-16 h-16 bg-white border-2 border-[#E91E63] rounded-xl flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E91E63" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="6"/>
                  <circle cx="12" cy="12" r="2"/>
                </svg>
              </div>
              {/* Connection Line */}
              <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-l-2 border-orange-300 border-dashed transform -rotate-45"></div>
            </div>

            {/* Left - Users */}
            <div className="absolute top-4 -left-20 group cursor-pointer transition-transform hover:scale-110">
              <div className="w-16 h-16 bg-white border-2 border-[#E91E63] rounded-xl flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E91E63" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              {/* Connection Line */}
              <div className="absolute top-8 right-0 w-8 h-2 border-t-2 border-orange-300 border-dashed"></div>
            </div>

            {/* Right - Customer Service */}
            <div className="absolute top-4 -right-20 group cursor-pointer transition-transform hover:scale-110">
              <div className="w-16 h-16 bg-white border-2 border-[#E91E63] rounded-xl flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E91E63" strokeWidth="2">
                  <path d="M9 12l2 2 4-4"/>
                  <path d="M21 12c.552 0 1-.448 1-1V8c0-.552-.448-1-1-1h-3.586l-1.707-1.707A.996.996 0 0 0 15 5H9c-.265 0-.52.105-.707.293L6.586 7H3c-.552 0-1 .448-1 1v3c0 .552.448 1 1 1h18z"/>
                </svg>
              </div>
              {/* Connection Line */}
              <div className="absolute top-8 left-0 w-8 h-2 border-t-2 border-orange-300 border-dashed"></div>
            </div>

            {/* Bottom Left - Handshake */}
            <div className="absolute -bottom-8 -left-12 group cursor-pointer transition-transform hover:scale-110">
              <div className="w-16 h-16 bg-white border-2 border-[#E91E63] rounded-xl flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E91E63" strokeWidth="2">
                  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
                </svg>
              </div>
              {/* Connection Line */}
              <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-r-2 border-orange-300 border-dashed transform -rotate-45"></div>
            </div>

            {/* Bottom Center - Handshake 2 */}
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 group cursor-pointer transition-transform hover:scale-110">
              <div className="w-16 h-16 bg-white border-2 border-[#E91E63] rounded-xl flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E91E63" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </div>
              {/* Connection Line */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-2 h-8 border-l-2 border-orange-300 border-dashed"></div>
            </div>

            {/* Bottom Right - Search */}
            <div className="absolute -bottom-8 -right-12 group cursor-pointer transition-transform hover:scale-110">
              <div className="w-16 h-16 bg-white border-2 border-[#E91E63] rounded-xl flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E91E63" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </div>
              {/* Connection Line */}
              <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-l-2 border-orange-300 border-dashed transform rotate-45"></div>
            </div>
          </div>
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
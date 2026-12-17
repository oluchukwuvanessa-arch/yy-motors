import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getGeneralWhatsAppLink, WHATSAPP_NUMBER_DISPLAY } from '../lib/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">
      
      {/* Tooltip Card */}
      {showTooltip && (
        <div className="bg-[#48141C] border border-[#B97882]/40 text-white p-3 rounded-sm shadow-2xl text-xs max-w-xs animate-in slide-in-from-bottom-2 duration-300 relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-[#E5DED8] hover:text-white p-0.5"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#B97882] animate-ping"></span>
            <span className="font-bold text-[#B97882] uppercase tracking-wider text-[10px]">Y.Y Motors Nig. Ltd</span>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-[#E5DED8] pr-3">
            Questions about a car? Chat with us directly on WhatsApp!
          </p>
        </div>
      )}

      {/* Floating Action Circle Button */}
      <a
        href={getGeneralWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#6D1F2B] hover:bg-[#48141C] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white relative group"
        aria-label={`Chat on WhatsApp with Y.Y Motors (${WHATSAPP_NUMBER_DISPLAY})`}
      >
        <MessageCircle className="w-7 h-7 fill-[#6D1F2B] stroke-white" />
        
        {/* Pulsing online status indicator */}
        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#2E7D5B] border-2 border-[#48141C] rounded-full"></span>
      </a>

    </div>
  );
};

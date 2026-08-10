import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getGeneralWhatsAppLink, WHATSAPP_NUMBER_DISPLAY } from '../lib/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">
      
      {/* Tooltip Card */}
      {showTooltip && (
        <div className="bg-[#1F1F1F] border border-white/10 text-white p-3 rounded-sm shadow-2xl text-xs max-w-xs animate-in slide-in-from-bottom-2 duration-300 relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-neutral-400 hover:text-white p-0.5"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-bold text-emerald-400 uppercase tracking-wider text-[10px]">Y.Y Motors Nig. Ltd</span>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-neutral-300 pr-3">
            Questions about a car? Chat with us directly on WhatsApp!
          </p>
        </div>
      )}

      {/* Floating Action Circle Button */}
      <a
        href={getGeneralWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-950/80 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white/20 relative group"
        aria-label={`Chat on WhatsApp with Y.Y Motors (${WHATSAPP_NUMBER_DISPLAY})`}
      >
        <MessageCircle className="w-7 h-7 fill-emerald-600 stroke-white" />
        
        {/* Pulsing online status indicator */}
        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-neutral-950 rounded-full"></span>
      </a>

    </div>
  );
};

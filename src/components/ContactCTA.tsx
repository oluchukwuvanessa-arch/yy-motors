import React from 'react';
import { MessageCircle, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { getGeneralWhatsAppLink, getPhoneCallLink, WHATSAPP_NUMBER_DISPLAY } from '../lib/whatsapp';

export const ContactCTA: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-[#0F0F0F] border-b border-white/5 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 block">
            DIRECT DEALERSHIP ENQUIRIES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-sans">
            Find Your Next Car
          </h2>

          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have a vehicle in mind? Contact <strong className="text-white">Y.Y Motors Nig. Ltd</strong> today and make an enquiry.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <a
            href={getGeneralWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-sm transition-all shadow-xl active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href={getPhoneCallLink()}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 bg-red-600/10 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-sm border border-red-600/30 transition-all shadow-xl active:scale-95"
          >
            <Phone className="w-4 h-4 text-red-500 hover:text-white" />
            <span>Call {WHATSAPP_NUMBER_DISPLAY}</span>
          </a>
        </div>

        {/* Quick Location Badge */}
        <div className="mt-12 pt-8 border-t border-white/5 inline-flex flex-col sm:flex-row items-center justify-center gap-6 text-[10px] uppercase tracking-widest text-neutral-400 font-bold">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-600 shrink-0" />
            <span>2, By Dendo, Ahmadu Bello Way, Kaduna</span>
          </div>
          <div className="hidden sm:inline text-neutral-700">•</div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
            <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
          </div>
        </div>

      </div>
    </section>
  );
};

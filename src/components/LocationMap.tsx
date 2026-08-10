import React from 'react';
import { MapPin, Navigation, Clock, Phone, MessageCircle, Building2, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_NUMBER_DISPLAY, getGeneralWhatsAppLink, getPhoneCallLink } from '../lib/whatsapp';

export const LocationMap: React.FC = () => {
  const addressText = "2, By Dendo, Ahmadu Bello Way, Kaduna 812103, Kaduna State, Nigeria";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`;

  return (
    <section id="location" className="py-20 bg-[#161616] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 block">
            PHYSICAL SHOWROOM
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            Visit Y.Y Motors Nig. Ltd
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm uppercase tracking-widest">
            Visit our physical dealership along Ahmadu Bello Way in Kaduna for physical vehicle inspections and enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Card Left */}
          <div className="lg:col-span-5 bg-[#1F1F1F] border border-white/5 rounded-sm p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                    Showroom Address
                  </h3>
                  <p className="text-sm font-bold text-white leading-snug font-sans">
                    2, By Dendo, Ahmadu Bello Way, Kaduna 812103, Kaduna State, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-black/40 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                    Showroom Hours
                  </h3>
                  <div className="text-xs text-gray-300 space-y-1">
                    <p><strong className="text-white">Monday – Saturday:</strong> 8:00 AM – 6:00 PM</p>
                    <p><strong className="text-white">Sunday:</strong> Closed / By Appointment</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-black/40 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                    Direct Dealership Line
                  </h3>
                  <p className="text-xs font-mono font-bold text-white">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">Available for calls and WhatsApp messages</p>
                </div>
              </div>

              <div className="p-4 rounded-sm bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Physical Inspection Available</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Walk-ins are welcomed during working hours. For specific vehicle availability, we advise messaging us on WhatsApp before visiting.
                </p>
              </div>

            </div>

            {/* Get Directions Button */}
            <div className="pt-6 mt-6 border-t border-white/5 flex flex-col sm:flex-row gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest py-3 px-4 rounded-sm transition-all shadow-lg"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={getGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest py-3 px-4 rounded-sm transition-all shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire First</span>
              </a>
            </div>

          </div>

          {/* Interactive Map Frame Right */}
          <div className="lg:col-span-7 bg-[#1F1F1F] border border-white/10 rounded-sm overflow-hidden min-h-[380px] relative shadow-2xl">
            <iframe
              title="Y.Y Motors Nig. Ltd Kaduna Showroom Location Map"
              src="https://maps.google.com/maps?q=Ahmadu%20Bello%20Way%2C%20Kaduna%2C%20Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[400px] border-0 filter grayscale invert contrast-125 opacity-85 hover:opacity-100 transition-opacity"
              loading="lazy"
              allowFullScreen
            ></iframe>

            {/* Custom Location Overlay Badge */}
            <div className="absolute top-4 left-4 p-3.5 rounded-sm bg-[#0F0F0F]/90 backdrop-blur-md border border-white/10 text-white shadow-2xl max-w-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-red-500 mb-0.5 uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>Y.Y Motors Nig. Ltd</span>
              </div>
              <p className="text-[10px] text-gray-300">
                2, By Dendo, Ahmadu Bello Way, Kaduna 812103
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { MessageCircle, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { getGeneralWhatsAppLink, WHATSAPP_NUMBER_DISPLAY } from '../lib/whatsapp';

interface HeroProps {
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  return (
    <section id="home" className="relative bg-[#48141C] overflow-hidden py-12 lg:py-20 border-b border-[#6D1F2B]">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#6D1F2B]/30 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-[#B97882]/15 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#6D1F2B_1px,transparent_1px)] [background-size:32px_32px] opacity-30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <span className="text-[#B97882] font-bold uppercase tracking-[0.2em] text-xs mb-3 block">
                Kaduna's Trusted Dealership • Ahmadu Bello Way
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[0.95] text-white mb-6">
                Drive With <br />
                <span className="font-bold text-[#B97882]">Confidence</span>
              </h1>
            </div>

            <p className="text-[#E5DED8] text-sm sm:text-base max-w-xl leading-relaxed opacity-90">
              Discover quality vehicles and connect with <strong className="text-white font-bold">Y.Y Motors Nig. Ltd</strong> for your next automobile. Located at 2, By Dendo, Ahmadu Bello Way, Kaduna.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onExploreClick}
                className="bg-[#6D1F2B] hover:bg-[#48141C] text-white border border-[#B97882]/40 px-8 py-3.5 text-xs font-bold uppercase tracking-widest rounded-sm transition-all shadow-lg text-center"
              >
                Explore Our Cars
              </button>

              <a
                href={getGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#B97882]/40 hover:border-[#B97882] px-8 py-3.5 text-xs font-bold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2 bg-[#6D1F2B]/30 hover:bg-[#6D1F2B] transition-all text-[#E5DED8] hover:text-white text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#B97882]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Quick Contact & Location Bar */}
            <div className="pt-6 border-t border-[#6D1F2B] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#E5DED8]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-sm bg-[#6D1F2B] border border-[#E5DED8]/20 flex items-center justify-center text-[#B97882]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-white font-bold uppercase text-[10px] tracking-wider">Location</div>
                  <div className="text-[#E5DED8] truncate text-[11px] opacity-80">Ahmadu Bello Way, Kaduna</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-sm bg-[#6D1F2B] border border-[#E5DED8]/20 flex items-center justify-center text-[#B97882]">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-white font-bold uppercase text-[10px] tracking-wider">Enquiries</div>
                  <div className="text-[#B97882] font-mono font-medium text-[11px]">{WHATSAPP_NUMBER_DISPLAY}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-sm bg-[#6D1F2B] border border-[#E5DED8]/20 flex items-center justify-center text-[#B97882]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-white font-bold uppercase text-[10px] tracking-wider">Verified Stock</div>
                  <div className="text-[#E5DED8] text-[11px] opacity-80">Foreign & Local Used</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Image Showcase Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-sm overflow-hidden border border-[#B97882]/30 shadow-2xl bg-[#6D1F2B] group">
              <img
                src="/src/assets/images/yy_motors_hero_1786365208269.jpg"
                alt="Y.Y Motors Nig. Ltd Kaduna Dealership Showroom"
                className="w-full h-[380px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#48141C] via-transparent to-transparent"></div>

              {/* Floating Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-sm bg-[#48141C]/95 backdrop-blur-md border border-[#B97882]/30 text-white flex items-center justify-between gap-3 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-sm bg-[#6D1F2B] border border-[#B97882]/40 flex items-center justify-center text-[#B97882] shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white">Y.Y Motors Nig. Ltd</div>
                    <div className="text-[10px] text-[#E5DED8]">2, By Dendo, Ahmadu Bello Way, Kaduna</div>
                  </div>
                </div>
                <a
                  href={getGeneralWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex bg-[#6D1F2B] hover:bg-[#48141C] text-white border border-[#B97882]/30 text-[10px] font-bold uppercase tracking-widest px-3 py-2 rounded-sm transition-colors whitespace-nowrap"
                >
                  Enquire Now
                </a>
              </div>
            </div>

            {/* Decorative Glow */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#B97882]/20 rounded-full blur-2xl pointer-events-none"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

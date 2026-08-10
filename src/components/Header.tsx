import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, Car, MessageCircle, Settings, ShieldCheck } from 'lucide-react';
import { WHATSAPP_NUMBER_DISPLAY, getGeneralWhatsAppLink } from '../lib/whatsapp';

interface HeaderProps {
  onOpenInventoryManager: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenInventoryManager, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Our Vehicles', href: '#vehicles' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner Bar */}
      <div className="bg-black/90 border-b border-white/5 text-neutral-400 text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-neutral-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-600" />
              2, By Dendo, Ahmadu Bello Way, Kaduna, Nigeria
            </span>
            <span className="hidden md:inline text-neutral-800">|</span>
            <span className="hidden md:flex items-center gap-1 text-emerald-400 font-medium tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5" />
              Kaduna Verified Dealership
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${WHATSAPP_NUMBER_DISPLAY}`} 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-500" />
              <span>Call: <strong className="text-white">{WHATSAPP_NUMBER_DISPLAY}</strong></span>
            </a>
            <button
              onClick={onOpenInventoryManager}
              className="flex items-center gap-1 text-neutral-400 hover:text-red-500 transition-colors text-[10px] font-bold uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded-sm border border-white/10"
              title="Manage live inventory"
            >
              <Settings className="w-3 h-3" />
              <span>Staff Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0F0F0F]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
            : 'bg-[#0F0F0F] py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white shadow-lg shadow-red-900/40 group-hover:scale-105 transition-transform">
                <Car className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold tracking-tighter text-white flex items-center gap-1.5 font-sans leading-none">
                  Y.Y MOTORS <span className="text-red-600 font-extrabold">NIG. LTD</span>
                </span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-neutral-400 font-semibold opacity-70">
                  PREMIUM AUTOMOBILE DEALER • KADUNA
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-sm border border-white/10">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                      isActive
                        ? 'text-red-500 font-bold border-b-2 border-red-600'
                        : 'text-neutral-300 hover:text-red-500 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Right Action Button */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href={getGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-600/10 text-red-500 border border-red-600/30 hover:bg-red-600 hover:text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all shadow-md active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-neutral-950 border-b border-neutral-800 px-4 pt-3 pb-6 mt-3 space-y-2 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="pt-4 border-t border-neutral-800 space-y-2">
              <a
                href={getGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-3 rounded-lg transition-all shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInventoryManager();
                }}
                className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 text-xs py-2 rounded-lg border border-neutral-800"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Dealership Inventory Manager</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

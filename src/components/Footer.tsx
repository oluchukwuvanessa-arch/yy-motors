import React from 'react';
import { Car, MapPin, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { WHATSAPP_NUMBER_DISPLAY, getGeneralWhatsAppLink, getPhoneCallLink } from '../lib/whatsapp';

export const Footer: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "name": "Y.Y Motors Nig. Ltd",
    "image": "https://images.unsplash.com/photo-1594502184342-2e12f877aa73",
    "telephone": WHATSAPP_NUMBER_DISPLAY,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2, By Dendo, Ahmadu Bello Way",
      "addressLocality": "Kaduna",
      "addressRegion": "Kaduna State",
      "postalCode": "812103",
      "addressCountry": "NG"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 10.5105,
      "longitude": 7.4165
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    },
    "priceRange": "$$$"
  };

  return (
    <footer className="bg-[#48141C] border-t border-[#6D1F2B] text-[#E5DED8] pt-16 pb-12">
      
      {/* Embed Structured Data for Local Business SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#6D1F2B]">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#6D1F2B] border border-[#B97882]/30 flex items-center justify-center text-white shadow-lg">
                <Car className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tighter flex items-center gap-1.5 font-sans">
                  Y.Y MOTORS <span className="text-[#B97882] font-extrabold">NIG. LTD</span>
                </span>
                <span className="text-[9px] tracking-[0.25em] text-[#E5DED8] uppercase font-semibold opacity-80">
                  PREMIUM AUTOMOBILE DEALER • KADUNA
                </span>
              </div>
            </div>

            <p className="text-xs text-[#E5DED8] leading-relaxed max-w-md opacity-90">
              Y.Y Motors Nig. Ltd is a professional automobile dealership based in Kaduna, Nigeria. We offer a curated selection of quality Tokunbo and Nigerian used vehicles with easy WhatsApp enquiries and transparent physical inspections.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#B97882] font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Official Physical Location in Kaduna State</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[10px] font-bold text-[#B97882] uppercase tracking-[0.2em] font-sans">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs uppercase tracking-wider">
              <li>
                <a href="#home" className="hover:text-[#B97882] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#B97882] transition-colors">About Y.Y Motors</a>
              </li>
              <li>
                <a href="#vehicles" className="hover:text-[#B97882] transition-colors">Our Vehicles</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#B97882] transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#B97882] transition-colors">Customer Reviews</a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#B97882] transition-colors">Kaduna Location</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#B97882] transition-colors">Contact Dealership</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-[10px] font-bold text-[#B97882] uppercase tracking-[0.2em] font-sans">
              Contact Dealership
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B97882] shrink-0 mt-0.5" />
                <span className="text-[#E5DED8]">
                  2, By Dendo, Ahmadu Bello Way, Kaduna 812103, Kaduna State, Nigeria
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B97882] shrink-0" />
                <a href={getPhoneCallLink()} className="text-white hover:text-[#B97882] font-mono font-medium">
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#B97882] shrink-0" />
                <a
                  href={getGeneralWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B97882] hover:underline font-semibold"
                >
                  WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#E5DED8] uppercase tracking-[0.2em] opacity-80">
          <p>© 2026 Y.Y Motors Nig. Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[10px]">
            <span>Ahmadu Bello Way, Kaduna</span>
            <span>•</span>
            <span>Designed for Excellence</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

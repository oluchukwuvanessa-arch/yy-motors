import React from 'react';
import { Car, MessageCircle, HeartHandshake, MapPin } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const cards = [
    {
      icon: Car,
      title: 'Quality Selection',
      description: 'Explore a curated selection of vehicles suitable for different luxury and daily needs.',
      badge: 'Curated Inventory'
    },
    {
      icon: MessageCircle,
      title: 'Easy Enquiries',
      description: 'Contact the dealership directly through instant WhatsApp messaging.',
      badge: 'Instant Support'
    },
    {
      icon: HeartHandshake,
      title: 'Customer Focused',
      description: 'Make vehicle enquiries and communication simple, clear and transparent.',
      badge: 'Trust & Guidance'
    },
    {
      icon: MapPin,
      title: 'Kaduna Location',
      description: 'Conveniently located along Ahmadu Bello Way, Kaduna State.',
      badge: 'Ahmadu Bello Way'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-[#48141C] border-b border-[#6D1F2B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B97882] block">
            THE Y.Y MOTORS ADVANTAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            Why Choose Y.Y Motors Nig. Ltd?
          </h2>
          <p className="text-[#E5DED8] text-xs sm:text-sm uppercase tracking-widest opacity-80">
            We prioritize convenience, vehicle quality, and straightforward communication for car buyers in Kaduna.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className="bg-[#6D1F2B]/40 border border-[#E5DED8]/15 rounded-sm p-6 hover:border-[#B97882] transition-all duration-300 group flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-sm bg-[#48141C] border border-[#B97882]/30 flex items-center justify-center text-[#B97882] group-hover:scale-105 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-bold text-[#B97882] bg-[#48141C] px-2.5 py-1 rounded-sm border border-[#B97882]/20 uppercase tracking-wider">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider group-hover:text-[#B97882] transition-colors font-sans">
                    {card.title}
                  </h3>

                  <p className="text-xs text-[#E5DED8] leading-relaxed opacity-90">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#48141C] flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#B97882]">
                  <span>Y.Y Motors Guarantee</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

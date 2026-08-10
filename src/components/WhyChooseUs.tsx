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
    <section id="why-us" className="py-20 bg-[#0F0F0F] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 block">
            THE Y.Y MOTORS ADVANTAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            Why Choose Y.Y Motors Nig. Ltd?
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm uppercase tracking-widest">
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
                className="bg-[#1F1F1F] border border-white/5 rounded-sm p-6 hover:border-red-600/30 transition-all duration-300 group flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-sm bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-bold text-gray-400 bg-black/40 px-2.5 py-1 rounded-sm border border-white/5 uppercase tracking-wider">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider group-hover:text-red-500 transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-red-500">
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

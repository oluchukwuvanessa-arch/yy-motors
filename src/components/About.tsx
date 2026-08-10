import React from 'react';
import { Car, HeartHandshake, MapPin, MessageSquareText, Shield, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: Car,
      title: 'Quality Vehicle Selection',
      description: 'Carefully selected Foreign Tokunbo and Nigerian Used sedans, SUVs, trucks, and luxury automobiles.'
    },
    {
      icon: HeartHandshake,
      title: 'Customer Service',
      description: 'Dedicated team committed to guiding you through clear information and vehicle inspections.'
    },
    {
      icon: MapPin,
      title: 'Convenient Kaduna Location',
      description: 'Easily accessible showroom located along Ahmadu Bello Way, Kaduna State.'
    },
    {
      icon: MessageSquareText,
      title: 'Easy Vehicle Enquiries',
      description: 'Instant direct messaging via WhatsApp for prompt response on vehicle availability.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#161616] border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-sm overflow-hidden border border-white/10 shadow-2xl bg-[#0F0F0F]">
              <img
                src="/src/assets/images/yy_motors_about_1786365219886.jpg"
                alt="Y.Y Motors Nig. Ltd Automobile Dealership Kaduna"
                className="w-full h-[420px] object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-sm bg-[#0F0F0F]/90 backdrop-blur border border-white/10 shadow-lg">
                <div className="flex items-center gap-3 text-red-500 font-bold text-xs uppercase tracking-wider mb-1">
                  <Shield className="w-4 h-4 text-red-600" />
                  <span>Physical Inspection Welcomed</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Visit our physical location at 2, By Dendo, Ahmadu Bello Way, Kaduna to inspect vehicles before purchase.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Pillars */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div>
              <span className="text-red-600 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
                About Y.Y Motors Nig. Ltd
              </h2>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              <strong className="text-white">Y.Y Motors Nig. Ltd</strong> is a Kaduna-based automobile dealership dedicated to assisting individuals, businesses, and corporate organizations in finding dependable and suitable vehicles. Located conveniently along Ahmadu Bello Way in Kaduna State, our primary focus is providing transparent vehicle presentation and dependable customer guidance.
            </p>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Whether you are looking for an executive luxury SUV, a reliable daily commuter sedan, or a heavy-duty pickup truck, we strive to make your vehicle search and enquiry process effortless, transparent, and hassle-free.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-4 rounded-sm bg-[#1F1F1F] border border-white/5 hover:border-red-600/30 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-sm bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 shrink-0">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed pl-11">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-neutral-400">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Prompt response on all WhatsApp enquiries during business hours.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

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
    <section id="about" className="py-20 bg-[#F6F2ED] border-b border-[#E5DED8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-sm overflow-hidden border border-[#E5DED8] shadow-xl bg-white">
              <img
                src="/src/assets/images/yy_motors_about_1786365219886.jpg"
                alt="Y.Y Motors Nig. Ltd Automobile Dealership Kaduna"
                className="w-full h-[420px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#48141C]/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-sm bg-[#48141C]/95 backdrop-blur border border-[#B97882]/30 shadow-xl">
                <div className="flex items-center gap-3 text-[#B97882] font-bold text-xs uppercase tracking-wider mb-1">
                  <Shield className="w-4 h-4 text-[#B97882]" />
                  <span>Physical Inspection Welcomed</span>
                </div>
                <p className="text-xs text-[#E5DED8] leading-relaxed">
                  Visit our physical location at 2, By Dendo, Ahmadu Bello Way, Kaduna to inspect vehicles before purchase.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Pillars */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div>
              <span className="text-[#6D1F2B] font-bold uppercase tracking-[0.2em] text-xs mb-2 block">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#242424] tracking-tight font-sans">
                About Y.Y Motors Nig. Ltd
              </h2>
            </div>

            <p className="text-[#6B6B6B] text-sm sm:text-base leading-relaxed">
              <strong className="text-[#242424]">Y.Y Motors Nig. Ltd</strong> is a Kaduna-based automobile dealership dedicated to assisting individuals, businesses, and corporate organizations in finding dependable and suitable vehicles. Located conveniently along Ahmadu Bello Way in Kaduna State, our primary focus is providing transparent vehicle presentation and dependable customer guidance.
            </p>

            <p className="text-[#6B6B6B] text-sm sm:text-base leading-relaxed">
              Whether you are looking for an executive luxury SUV, a reliable daily commuter sedan, or a heavy-duty pickup truck, we strive to make your vehicle search and enquiry process effortless, transparent, and hassle-free.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-4 rounded-sm bg-white border border-[#E5DED8] hover:border-[#6D1F2B] shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-sm bg-[#48141C] flex items-center justify-center text-[#B97882] shrink-0">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#242424]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#6B6B6B] leading-relaxed pl-11">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#6B6B6B]">
              <CheckCircle className="w-4 h-4 text-[#2E7D5B] shrink-0" />
              <span>Prompt response on all WhatsApp enquiries during business hours.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

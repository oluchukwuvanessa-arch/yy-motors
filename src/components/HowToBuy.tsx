import React from 'react';
import { Search, MessageCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { getGeneralWhatsAppLink } from '../lib/whatsapp';

export const HowToBuy: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Browse',
      subtitle: 'Explore Available Inventory',
      description: 'Explore the available vehicles online or search by make, model, body style, and specifications.',
      icon: Search
    },
    {
      number: '02',
      title: 'Enquire',
      subtitle: 'WhatsApp Contact',
      description: 'Send an enquiry through WhatsApp with a single click to ask about vehicle details and availability.',
      icon: MessageCircle
    },
    {
      number: '03',
      title: 'Inspect & Purchase',
      subtitle: 'Kaduna Showroom Visit',
      description: 'Arrange a vehicle inspection and discuss the next steps directly with Y.Y Motors Nig. Ltd along Ahmadu Bello Way.',
      icon: ShieldCheck
    }
  ];

  return (
    <section className="py-20 bg-[#161616] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 block">
            SIMPLE 3-STEP PROCESS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            How To Find & Buy Your Car
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm uppercase tracking-widest">
            Getting your next automobile in Kaduna is straightforward with Y.Y Motors Nig. Ltd.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx}
                className="bg-[#1F1F1F] border border-white/5 rounded-sm p-8 relative flex flex-col justify-between group hover:border-red-600/30 transition-all shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-light tracking-tighter text-red-600/90 font-mono">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-sm bg-black/40 border border-white/10 flex items-center justify-center text-gray-300 group-hover:text-white group-hover:border-red-600/40 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-wider font-sans">
                    {step.title}
                  </h3>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-red-500 mb-3">
                    {step.subtitle}
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {idx === 1 && (
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <a
                      href={getGeneralWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span>Start WhatsApp Enquiry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

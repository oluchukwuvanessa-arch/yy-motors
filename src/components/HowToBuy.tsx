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
    <section className="py-20 bg-[#F6F2ED] border-b border-[#E5DED8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1F2B] block">
            SIMPLE 3-STEP PROCESS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#242424] tracking-tight font-sans">
            How To Find & Buy Your Car
          </h2>
          <p className="text-[#6B6B6B] text-xs sm:text-sm uppercase tracking-widest">
            Getting your next automobile in Kaduna is straightforward with Y.Y Motors Nig. Ltd.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx}
                className="bg-white border border-[#E5DED8] rounded-sm p-8 relative flex flex-col justify-between group hover:border-[#6D1F2B] transition-all shadow-md hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-extrabold tracking-tighter text-[#6D1F2B] font-mono">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-sm bg-[#48141C] flex items-center justify-center text-[#B97882]">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#242424] mb-1 uppercase tracking-wider font-sans">
                    {step.title}
                  </h3>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#B97882] mb-3">
                    {step.subtitle}
                  </div>

                  <p className="text-xs text-[#6B6B6B] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {idx === 1 && (
                  <div className="mt-6 pt-4 border-t border-[#E5DED8]">
                    <a
                      href={getGeneralWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#6D1F2B] hover:text-[#48141C] transition-colors"
                    >
                      <span>Start WhatsApp Enquiry</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B97882]" />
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

import React from 'react';
import { Star, MessageSquareQuote, Info } from 'lucide-react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/vehicles';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#0F0F0F] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 block">
            FEEDBACK & REVIEWS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            What Our Customers Say
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm uppercase tracking-widest">
            Read experience feedback from buyers and visitors to Y.Y Motors Nig. Ltd in Kaduna.
          </p>
        </div>

        {/* Small Admin/Content Note as requested */}
        <div className="max-w-2xl mx-auto mb-10 p-3.5 rounded-sm bg-[#161616] border border-white/10 text-gray-300 text-xs flex items-center justify-center gap-2.5 shadow-inner">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="font-medium text-center">
            Replace these placeholder testimonials with verified customer reviews before publishing.
          </span>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLACEHOLDER_TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-[#1F1F1F] border border-white/5 rounded-sm p-6 flex flex-col justify-between shadow-xl relative hover:border-red-600/30 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                    ))}
                  </div>
                  <span className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-sm bg-black/40 text-gray-400 border border-white/5">
                    Placeholder
                  </span>
                </div>

                <p className="text-xs text-gray-300 italic leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-black/40 border border-white/10 flex items-center justify-center text-red-500 font-bold text-xs">
                  CR
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                    {review.title}
                  </h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Kaduna Customer Feedback</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

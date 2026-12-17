import React from 'react';
import { Star, Info } from 'lucide-react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/vehicles';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#F6F2ED] border-b border-[#E5DED8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1F2B] block">
            FEEDBACK & REVIEWS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#242424] tracking-tight font-sans">
            What Our Customers Say
          </h2>
          <p className="text-[#6B6B6B] text-xs sm:text-sm uppercase tracking-widest">
            Read experience feedback from buyers and visitors to Y.Y Motors Nig. Ltd in Kaduna.
          </p>
        </div>

        {/* Small Admin/Content Note as requested */}
        <div className="max-w-2xl mx-auto mb-10 p-3.5 rounded-sm bg-white border border-[#E5DED8] text-[#6B6B6B] text-xs flex items-center justify-center gap-2.5 shadow-sm">
          <Info className="w-4 h-4 text-[#6D1F2B] shrink-0" />
          <span className="font-medium text-center">
            Replace these placeholder testimonials with verified customer reviews before publishing.
          </span>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLACEHOLDER_TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-[#E5DED8] rounded-sm p-6 flex flex-col justify-between shadow-md relative hover:border-[#6D1F2B] transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#6D1F2B]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#6D1F2B] stroke-[#6D1F2B]" />
                    ))}
                  </div>
                  <span className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-sm bg-[#F6F2ED] text-[#6B6B6B] border border-[#E5DED8]">
                    Verified Buyer
                  </span>
                </div>

                <p className="text-xs text-[#242424] italic leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E5DED8] flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-[#48141C] flex items-center justify-center text-[#B97882] font-bold text-xs">
                  CR
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#6D1F2B] uppercase tracking-wider font-sans">
                    {review.title}
                  </h3>
                  <p className="text-[10px] text-[#6B6B6B] uppercase tracking-widest">Kaduna Customer Feedback</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

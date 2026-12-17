import React, { useState } from 'react';
import { Eye, MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { Vehicle } from '../types';
import { getVehicleWhatsAppLink } from '../lib/whatsapp';

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onViewDetails }) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const images = vehicle.images && vehicle.images.length > 0
    ? vehicle.images
    : ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'];

  return (
    <div className="bg-white rounded-md overflow-hidden flex flex-col group border border-[#E5DED8] hover:border-[#6D1F2B] transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1">
      {/* Image Gallery Header */}
      <div className="h-48 sm:h-52 bg-[#48141C] relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url("${images[activeImgIndex]}")` }}
        ></div>
        
        {/* Condition Badge Top Right */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          {vehicle.availability === 'sold' ? (
            <span className="bg-[#48141C]/95 text-[#B97882] border border-[#B97882]/50 text-[9px] font-black px-2.5 py-1 uppercase tracking-widest rounded-sm shadow-md">
              SOLD
            </span>
          ) : (
            <span className="bg-[#48141C] text-white text-[9px] font-bold px-2.5 py-1 uppercase tracking-widest rounded-sm shadow-md border border-[#B97882]/40">
              {vehicle.year} • {vehicle.condition}
            </span>
          )}
        </div>

        {vehicle.availability === 'sold' && (
          <div className="absolute inset-0 bg-[#48141C]/80 backdrop-blur-[2px] flex items-center justify-center z-10">
            <div className="bg-[#48141C] text-[#B97882] font-black text-xl uppercase tracking-[0.3em] px-6 py-2 border-2 border-[#B97882] shadow-2xl -rotate-6">
              SOLD
            </div>
          </div>
        )}

        {vehicle.featured && vehicle.availability !== 'sold' && (
          <div className="absolute top-3 left-3 bg-[#6D1F2B] text-white text-[9px] font-extrabold px-2.5 py-1 uppercase tracking-wider rounded-sm shadow flex items-center gap-1 z-10 border border-[#B97882]/40">
            <Sparkles className="w-3 h-3 text-[#B97882]" />
            Featured
          </div>
        )}

        {/* Thumbnail Selector Dots if multi-image */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 z-10 flex justify-center gap-1.5 px-3">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeImgIndex === idx ? 'bg-[#B97882] w-5' : 'bg-white/60 hover:bg-white'
                }`}
                aria-label={`View photo ${idx + 1}`}
              />
            ))}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#48141C]/80 via-transparent to-transparent opacity-60 pointer-events-none"></div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Make & Model Title */}
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-base font-bold uppercase tracking-wider text-[#242424] group-hover:text-[#6D1F2B] transition-colors font-sans">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-[10px] text-[#6B6B6B] uppercase font-semibold mb-4 bg-[#F6F2ED] p-2.5 rounded-sm border border-[#E5DED8]">
            <span>Trans: <strong className="text-[#242424]">{vehicle.transmission}</strong></span>
            <span>Fuel: <strong className="text-[#242424]">{vehicle.fuelType}</strong></span>
            <span>Mileage: <strong className="text-[#242424]">{vehicle.mileage}</strong></span>
            <span>Category: <strong className="text-[#242424]">{vehicle.category}</strong></span>
          </div>

          {/* Vehicle Short Description */}
          <p className="text-xs text-[#6B6B6B] line-clamp-2 leading-relaxed mb-4">
            {vehicle.description}
          </p>
        </div>

        {/* Action Buttons Section */}
        <div className="mt-auto space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onViewDetails(vehicle)}
              className="bg-[#48141C] text-white py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-wider hover:bg-[#6D1F2B] transition-colors flex items-center justify-center gap-1.5 shadow-sm border border-[#B97882]/20"
            >
              <Eye className="w-3.5 h-3.5 text-[#B97882]" />
              <span>Details</span>
            </button>

            <a
              href={getVehicleWhatsAppLink(vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#6D1F2B] text-white hover:bg-[#48141C] py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-1.5 shadow-sm border border-[#B97882]/30"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Enquire</span>
            </a>
          </div>

          <div className="flex items-center justify-between text-[9px] text-[#6B6B6B] uppercase tracking-widest pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#2E7D5B]" />
              Kaduna Showroom
            </span>
            <span>Ref: #{vehicle.id.toUpperCase()}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

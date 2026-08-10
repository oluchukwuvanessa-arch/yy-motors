import React, { useState } from 'react';
import { Gauge, Fuel, Cog, Info, MessageCircle, Eye, Calendar, Sparkles, ShieldCheck } from 'lucide-react';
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
    <div className="bg-[#1F1F1F] rounded-lg overflow-hidden flex flex-col group border border-white/5 hover:border-red-600/30 transition-all duration-500 shadow-xl hover:shadow-2xl">
      {/* Image Gallery Header */}
      <div className="h-48 sm:h-52 bg-neutral-900 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url("${images[activeImgIndex]}")` }}
        ></div>
        
        {/* Condition Badge Top Right */}
        <div className="absolute top-3 right-3 bg-red-600 text-white text-[9px] font-bold px-2.5 py-1 uppercase tracking-widest rounded-sm shadow-md">
          {vehicle.year} • {vehicle.condition}
        </div>

        {vehicle.featured && (
          <div className="absolute top-3 left-3 bg-black/80 backdrop-blur text-amber-400 text-[9px] font-bold px-2 py-1 uppercase tracking-wider rounded-sm border border-amber-500/30 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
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
                  activeImgIndex === idx ? 'bg-red-600 w-5' : 'bg-white/40 hover:bg-white'
                }`}
                aria-label={`View photo ${idx + 1}`}
              />
            ))}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F] via-transparent to-transparent opacity-80 pointer-events-none"></div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Make & Model Title */}
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-base font-bold uppercase tracking-wider text-white group-hover:text-red-500 transition-colors">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-[10px] text-gray-400 uppercase font-semibold mb-4 bg-black/30 p-2.5 rounded-sm border border-white/5">
            <span>Transmission: <strong className="text-gray-200">{vehicle.transmission}</strong></span>
            <span>Fuel: <strong className="text-gray-200">{vehicle.fuelType}</strong></span>
            <span>Mileage: <strong className="text-gray-200">{vehicle.mileage}</strong></span>
            <span>Category: <strong className="text-gray-200">{vehicle.category}</strong></span>
          </div>

          {/* Vehicle Short Description */}
          <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4">
            {vehicle.description}
          </p>
        </div>

        {/* Action Buttons Section */}
        <div className="mt-auto space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onViewDetails(vehicle)}
              className="bg-neutral-800 text-white py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-wider hover:bg-neutral-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5 text-neutral-400" />
              <span>Details</span>
            </button>

            <a
              href={getVehicleWhatsAppLink(vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600/10 text-red-500 border border-red-600/20 py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-wider text-center hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Enquire</span>
            </a>
          </div>

          <div className="flex items-center justify-between text-[9px] text-gray-500 uppercase tracking-widest pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-500" />
              Kaduna Showroom
            </span>
            <span>Ref: #{vehicle.id.toUpperCase()}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

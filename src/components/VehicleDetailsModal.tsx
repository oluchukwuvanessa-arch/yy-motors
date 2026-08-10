import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Phone, CheckCircle2, ShieldCheck, MapPin, Gauge, Fuel, Cog, Car, ChevronLeft, ChevronRight, Share2, AlertCircle } from 'lucide-react';
import { Vehicle } from '../types';
import { getVehicleWhatsAppLink, getPhoneCallLink, WHATSAPP_NUMBER_DISPLAY } from '../lib/whatsapp';

interface VehicleDetailsModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export const VehicleDetailsModal: React.FC<VehicleDetailsModalProps> = ({ vehicle, onClose }) => {
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedImgIdx(0);
  }, [vehicle]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!vehicle) return null;

  const images = vehicle.images && vehicle.images.length > 0
    ? vehicle.images
    : ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80'];

  const handleNextImage = () => {
    setSelectedImgIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setSelectedImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      {/* Backdrop click to dismiss */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Main Modal Window */}
      <div className="relative w-full max-w-4xl bg-[#0F0F0F] border border-white/10 rounded-sm shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#161616] shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-red-600/10 text-red-500 border border-red-600/20">
              {vehicle.condition}
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-sans truncate">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h2>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-sm bg-black/40 hover:bg-white/10 text-gray-300 border border-white/5 transition-colors"
              title="Share vehicle link"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-sm bg-black/40 hover:bg-white/10 text-gray-300 border border-white/5 transition-colors"
              aria-label="Close vehicle details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Content (Scrollable) */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Main Gallery Showcase */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] sm:aspect-[16/9] bg-black rounded-sm overflow-hidden border border-white/10">
              <img
                src={images[selectedImgIdx]}
                alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} Photo ${selectedImgIdx + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-black/80 hover:bg-black text-white transition-colors border border-white/20"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-black/80 hover:bg-black text-white transition-colors border border-white/20"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-sm bg-black/80 text-[10px] font-mono font-bold text-white uppercase tracking-widest border border-white/10">
                {selectedImgIdx + 1} / {images.length}
              </div>
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIdx(idx)}
                    className={`relative w-20 h-14 rounded-sm overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImgIdx === idx ? 'border-red-600 scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contact Prompt Banner — NO PRICES DISPLAYED */}
          <div className="p-4 rounded-sm bg-[#1F1F1F] border border-white/10 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 shrink-0">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                  Enquire Directly for Availability
                </p>
                <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                  Y.Y Motors Nig. Ltd • Ahmadu Bello Way, Kaduna
                </p>
              </div>
            </div>

            <a
              href={getVehicleWhatsAppLink(vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-widest px-5 py-3 rounded-sm transition-all shrink-0 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          {/* Specifications Grid */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">
              Vehicle Specifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Make</span>
                <span className="text-xs font-bold text-white">{vehicle.make}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Model</span>
                <span className="text-xs font-bold text-white">{vehicle.model}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Year</span>
                <span className="text-xs font-bold text-white">{vehicle.year}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Condition</span>
                <span className="text-xs font-bold text-emerald-400">{vehicle.condition}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Mileage</span>
                <span className="text-xs font-bold text-white">{vehicle.mileage}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Transmission</span>
                <span className="text-xs font-bold text-white">{vehicle.transmission}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Fuel Type</span>
                <span className="text-xs font-bold text-white">{vehicle.fuelType}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Engine</span>
                <span className="text-xs font-bold text-white truncate block">{vehicle.engine}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Exterior Color</span>
                <span className="text-xs font-bold text-white">{vehicle.exteriorColor}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Interior Color</span>
                <span className="text-xs font-bold text-white">{vehicle.interiorColor}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Drivetrain</span>
                <span className="text-xs font-bold text-white">{vehicle.drivetrain}</span>
              </div>
              <div className="p-3 bg-[#161616] rounded-sm border border-white/5">
                <span className="text-[9px] text-neutral-400 block uppercase tracking-widest font-bold">Location</span>
                <span className="text-xs font-bold text-red-500">Kaduna Showroom</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">
              Overview & Condition Notes
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed bg-[#161616] p-4 rounded-sm border border-white/5">
              {vehicle.description}
            </p>
          </div>

          {/* Key Features List */}
          {vehicle.features && vehicle.features.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">
                Available Features & Options
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {vehicle.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-300 bg-[#161616] p-2.5 rounded-sm border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Bar with Primary Actions */}
        <div className="p-4 sm:p-5 border-t border-white/5 bg-[#161616] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Visit 2, By Dendo, Ahmadu Bello Way, Kaduna to inspect</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={getPhoneCallLink()}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-black/40 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest px-4 py-3 rounded-sm border border-white/10 transition-colors"
            >
              <Phone className="w-4 h-4 text-neutral-300" />
              <span>Call Dealership</span>
            </a>

            <a
              href={getVehicleWhatsAppLink(vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-sm transition-all shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

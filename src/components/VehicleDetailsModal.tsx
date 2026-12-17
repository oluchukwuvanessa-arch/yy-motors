import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Phone, CheckCircle2, ShieldCheck, Share2, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Vehicle } from '../types';
import { getVehicleWhatsAppLink, getPhoneCallLink } from '../lib/whatsapp';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-[#48141C]/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      {/* Backdrop click to dismiss */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Main Modal Window */}
      <div className="relative w-full max-w-4xl bg-[#48141C] border border-[#B97882]/30 rounded-sm shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[90vh] text-white">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#6D1F2B] bg-[#6D1F2B]/40 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#6D1F2B] text-white border border-[#B97882]/30">
              {vehicle.condition}
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-sans truncate">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h2>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-sm bg-[#48141C] hover:bg-[#6D1F2B] text-[#E5DED8] hover:text-white border border-[#E5DED8]/15 transition-colors"
              title={copied ? "Link Copied!" : "Share vehicle link"}
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-sm bg-[#48141C] hover:bg-[#6D1F2B] text-[#E5DED8] hover:text-white border border-[#E5DED8]/15 transition-colors"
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
            <div className="relative aspect-[16/9] bg-[#6D1F2B]/20 rounded-sm overflow-hidden border border-[#6D1F2B]">
              <img
                src={images[selectedImgIdx]}
                alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} Photo ${selectedImgIdx + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {vehicle.availability === 'sold' && (
                <div className="absolute inset-0 bg-[#48141C]/80 backdrop-blur-[2px] flex flex-col items-center justify-center z-10 pointer-events-none">
                  <div className="bg-[#48141C] text-[#B97882] font-black text-2xl sm:text-3xl uppercase tracking-[0.4em] px-8 py-3 border-2 border-[#B97882] shadow-2xl -rotate-6">
                    SOLD
                  </div>
                  <p className="text-[#E5DED8] text-xs uppercase tracking-widest mt-4 font-bold">
                    This vehicle has been sold
                  </p>
                </div>
              )}

              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-[#48141C]/80 hover:bg-[#48141C] text-[#B97882] transition-colors border border-[#B97882]/30"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-[#48141C]/80 hover:bg-[#48141C] text-[#B97882] transition-colors border border-[#B97882]/30"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-sm bg-[#48141C]/90 text-[10px] font-mono font-bold text-[#B97882] uppercase tracking-widest border border-[#B97882]/30">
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
                      selectedImgIdx === idx ? 'border-[#B97882] scale-105' : 'border-[#6D1F2B] opacity-60 hover:opacity-100'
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
          <div className="p-4 rounded-sm bg-[#6D1F2B]/40 border border-[#B97882]/30 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-[#48141C] border border-[#B97882]/30 flex items-center justify-center text-[#B97882] shrink-0">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                  Enquire Directly for Availability
                </p>
                <p className="text-[10px] uppercase tracking-widest text-[#E5DED8]">
                  Y.Y Motors Nig. Ltd • Ahmadu Bello Way, Kaduna
                </p>
              </div>
            </div>

            <a
              href={getVehicleWhatsAppLink(vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#6D1F2B] hover:bg-[#48141C] text-white text-xs font-bold uppercase tracking-widest px-5 py-3 rounded-sm transition-all shrink-0 shadow-lg border border-[#B97882]/40"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          {/* Specifications Grid */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-[#B97882] uppercase tracking-[0.2em]">
              Vehicle Specifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Make</span>
                <span className="text-xs font-bold text-white">{vehicle.make}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Model</span>
                <span className="text-xs font-bold text-white">{vehicle.model}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Year</span>
                <span className="text-xs font-bold text-white">{vehicle.year}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Condition</span>
                <span className="text-xs font-bold text-[#B97882]">{vehicle.condition}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Mileage</span>
                <span className="text-xs font-bold text-white">{vehicle.mileage}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Transmission</span>
                <span className="text-xs font-bold text-white">{vehicle.transmission}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Fuel Type</span>
                <span className="text-xs font-bold text-white">{vehicle.fuelType}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Engine</span>
                <span className="text-xs font-bold text-white truncate block">{vehicle.engine}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Exterior Color</span>
                <span className="text-xs font-bold text-white">{vehicle.exteriorColor}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Interior Color</span>
                <span className="text-xs font-bold text-white">{vehicle.interiorColor}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Drivetrain</span>
                <span className="text-xs font-bold text-white">{vehicle.drivetrain}</span>
              </div>
              <div className="p-3 bg-[#6D1F2B]/30 rounded-sm border border-[#E5DED8]/10">
                <span className="text-[9px] text-[#E5DED8] block uppercase tracking-widest font-bold opacity-80">Location</span>
                <span className="text-xs font-bold text-[#B97882]">Kaduna Showroom</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold text-[#B97882] uppercase tracking-[0.2em]">
              Overview & Condition Notes
            </h3>
            <p className="text-xs text-[#E5DED8] leading-relaxed bg-[#6D1F2B]/30 p-4 rounded-sm border border-[#E5DED8]/10">
              {vehicle.description}
            </p>
          </div>

          {/* Key Features List */}
          {vehicle.features && vehicle.features.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-[10px] font-bold text-[#B97882] uppercase tracking-[0.2em]">
                Available Features & Options
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {vehicle.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#E5DED8] bg-[#6D1F2B]/30 p-2.5 rounded-sm border border-[#E5DED8]/10">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D5B] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Bar with Primary Actions */}
        <div className="p-4 sm:p-5 border-t border-[#6D1F2B] bg-[#6D1F2B]/40 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#E5DED8]">
            <ShieldCheck className="w-4 h-4 text-[#B97882]" />
            <span>Visit 2, By Dendo, Ahmadu Bello Way, Kaduna to inspect</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={getPhoneCallLink()}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-[#48141C] hover:bg-[#6D1F2B] text-white text-xs font-bold uppercase tracking-widest px-4 py-3 rounded-sm border border-[#E5DED8]/15 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#B97882]" />
              <span>Call Dealership</span>
            </a>

            <a
              href={getVehicleWhatsAppLink(vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-[#6D1F2B] hover:bg-[#48141C] text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-sm transition-all shadow-lg border border-[#B97882]/40"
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

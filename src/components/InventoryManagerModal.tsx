import React, { useState } from 'react';
import { X, Plus, Trash2, Edit3, Save, RefreshCw, Car, ShieldAlert, Check, Upload } from 'lucide-react';
import { Vehicle, VehicleCategory, VehicleCondition, TransmissionType, FuelType } from '../types';

interface InventoryManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicles: Vehicle[];
  onAddVehicle: (v: Vehicle) => void;
  onUpdateVehicle: (v: Vehicle) => void;
  onDeleteVehicle: (id: string) => void;
  onResetInventory: () => void;
}

export const InventoryManagerModal: React.FC<InventoryManagerModalProps> = ({
  isOpen,
  onClose,
  vehicles,
  onAddVehicle,
  onUpdateVehicle,
  onDeleteVehicle,
  onResetInventory
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // New Vehicle Form State
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    make: 'Toyota',
    model: 'Corolla',
    year: 2021,
    category: 'Sedan',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '40,000 km',
    engine: '1.8L 4-Cylinder',
    exteriorColor: 'Silver',
    interiorColor: 'Black Leather',
    drivetrain: 'FWD',
    description: 'Clean vehicle with full service history and duty paid.',
    features: ['Leather Interior', 'Keyless Entry', 'Reverse Camera', 'Customs Duty Paid'],
    images: ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'],
    isAvailable: true
  });

  if (!isOpen) return null;

  const handleSaveNew = () => {
    if (!formData.make || !formData.model) return;

    const newVehicle: Vehicle = {
      id: `yy-veh-${Date.now()}`,
      make: formData.make || 'Toyota',
      model: formData.model || 'Model',
      year: Number(formData.year) || 2021,
      category: (formData.category as VehicleCategory) || 'Sedan',
      condition: (formData.condition as VehicleCondition) || 'Foreign Used / Tokunbo',
      transmission: (formData.transmission as TransmissionType) || 'Automatic',
      fuelType: (formData.fuelType as FuelType) || 'Petrol',
      mileage: formData.mileage || '0 km',
      engine: formData.engine || 'Standard Engine',
      exteriorColor: formData.exteriorColor || 'Black',
      interiorColor: formData.interiorColor || 'Black',
      drivetrain: formData.drivetrain || 'FWD',
      description: formData.description || 'Quality vehicle in Kaduna showroom.',
      features: formData.features || ['Keyless Entry'],
      images: formData.images && formData.images.length > 0
        ? formData.images
        : ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'],
      isAvailable: true,
      dateAdded: new Date().toISOString().split('T')[0],
      isPlaceholder: false
    };

    onAddVehicle(newVehicle);
    setIsAdding(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#0F0F0F] border border-white/10 rounded-sm shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/5 bg-[#161616] flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Car className="w-5 h-5 text-red-600" />
              Y.Y Motors Nig. Ltd — Inventory Management
            </h2>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">
              Easily update, add or modify dealership vehicles in Kaduna.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-sm bg-black/40 text-neutral-400 hover:text-white border border-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notice */}
        <div className="bg-[#1F1F1F] border-b border-white/5 p-3 px-6 text-xs text-neutral-300 flex items-center justify-between">
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <ShieldAlert className="w-4 h-4 text-red-500 shrink-0" />
            <span>Note: No price fields exist by dealership policy. Enquiries are made via WhatsApp.</span>
          </span>
          <button
            onClick={onResetInventory}
            className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-gray-300 hover:text-white bg-black/40 px-2.5 py-1 rounded-sm border border-white/10"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Demo Inventory</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {!isAdding ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase text-neutral-400 tracking-[0.2em]">
                  Current Vehicles ({vehicles.length})
                </span>
                <button
                  onClick={() => setIsAdding(true)}
                  className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-sm transition-all shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Vehicle</span>
                </button>
              </div>

              <div className="space-y-3">
                {vehicles.map((v) => (
                  <div
                    key={v.id}
                    className="p-4 rounded-sm bg-[#1F1F1F] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={v.images[0]}
                        alt={v.model}
                        className="w-16 h-12 object-cover rounded-sm bg-black border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                            {v.year} {v.make} {v.model}
                          </h3>
                          <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-black/40 text-emerald-400 border border-white/5">
                            {v.condition}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                          {v.transmission} • {v.fuelType} • {v.mileage}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => onDeleteVehicle(v.id)}
                        className="p-2 rounded-sm bg-black/40 hover:bg-red-600/20 text-neutral-400 hover:text-red-500 border border-white/5 transition-colors"
                        title="Delete vehicle"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Add Vehicle Form */
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">
                  Add Vehicle To Kaduna Inventory
                </h3>
                <button
                  onClick={() => setIsAdding(false)}
                  className="text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Make / Brand</label>
                  <input
                    type="text"
                    value={formData.make}
                    onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                    className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Model Name</label>
                  <input
                    type="text"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Year</label>
                  <input
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Condition</label>
                  <select
                    value={formData.condition}
                    onChange={(e) => setFormData({ ...formData, condition: e.target.value as VehicleCondition })}
                    className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-white"
                  >
                    <option value="Foreign Used / Tokunbo">Foreign Used / Tokunbo</option>
                    <option value="Nigerian Used">Nigerian Used</option>
                    <option value="Brand New">Brand New</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Transmission</label>
                  <select
                    value={formData.transmission}
                    onChange={(e) => setFormData({ ...formData, transmission: e.target.value as TransmissionType })}
                    className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-white"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Mileage</label>
                  <input
                    type="text"
                    value={formData.mileage}
                    onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                    placeholder="e.g. 45,000 km"
                    className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Image URL</label>
                <input
                  type="text"
                  value={formData.images ? formData.images[0] : ''}
                  onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
                  className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-xs text-white"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Vehicle Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-[#161616] border border-white/10 rounded-sm p-2.5 text-xs text-white"
                ></textarea>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-sm bg-black/40 text-neutral-400 text-xs font-bold uppercase tracking-widest border border-white/5"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNew}
                  className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-sm transition-colors shadow"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Vehicle</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

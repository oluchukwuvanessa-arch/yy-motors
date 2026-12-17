import React from 'react';
import { Search, RotateCcw, Filter } from 'lucide-react';
import { FilterState } from '../types';

interface VehicleFilterProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  makesList: string[];
  totalResults: number;
}

export const VehicleFilter: React.FC<VehicleFilterProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  makesList,
  totalResults
}) => {
  const handleChange = (field: keyof FilterState, value: string) => {
    onFilterChange({
      ...filters,
      [field]: value
    });
  };

  const hasActiveFilters = 
    filters.searchQuery !== '' ||
    filters.make !== 'All' ||
    filters.category !== 'All' ||
    filters.condition !== 'All' ||
    filters.transmission !== 'All' ||
    filters.fuelType !== 'All';

  return (
    <div className="bg-white border border-[#E5DED8] rounded-sm p-5 sm:p-6 shadow-md mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5 pb-4 border-b border-[#E5DED8]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-sm bg-[#48141C] flex items-center justify-center text-[#B97882]">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#242424] font-sans">Filter Inventory</h3>
            <p className="text-[10px] uppercase tracking-widest text-[#6B6B6B]">Refine by make, body type, condition or specs</p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm bg-[#48141C] text-white border border-[#6D1F2B]">
            {totalResults} {totalResults === 1 ? 'Vehicle' : 'Vehicles'} Available
          </span>

          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white bg-[#6D1F2B] hover:bg-[#48141C] px-3 py-1 rounded-sm transition-all shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {/* Search Input Bar */}
        <div className="sm:col-span-2 lg:col-span-2 relative">
          <label className="block text-[10px] font-bold text-[#6B6B6B] uppercase tracking-widest mb-1">
            Keyword Search
          </label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B6B]" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => handleChange('searchQuery', e.target.value)}
              placeholder="Search make, model, year..."
              className="w-full bg-[#F6F2ED] border border-[#E5DED8] rounded-sm pl-9 pr-4 py-2 text-xs text-[#242424] placeholder-[#6B6B6B] focus:outline-none focus:border-[#6D1F2B] transition-colors"
            />
          </div>
        </div>

        {/* Make Filter */}
        <div>
          <label className="block text-[10px] font-bold text-[#6B6B6B] uppercase tracking-widest mb-1">
            Make / Brand
          </label>
          <select
            value={filters.make}
            onChange={(e) => handleChange('make', e.target.value)}
            className="w-full bg-[#F6F2ED] border border-[#E5DED8] rounded-sm px-3 py-2 text-xs text-[#242424] focus:outline-none focus:border-[#6D1F2B] transition-colors cursor-pointer"
          >
            <option value="All">All Makes</option>
            {makesList.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Vehicle Category */}
        <div>
          <label className="block text-[10px] font-bold text-[#6B6B6B] uppercase tracking-widest mb-1">
            Body Type
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleChange('category', e.target.value)}
            className="w-full bg-[#F6F2ED] border border-[#E5DED8] rounded-sm px-3 py-2 text-xs text-[#242424] focus:outline-none focus:border-[#6D1F2B] transition-colors cursor-pointer"
          >
            <option value="All">All Body Types</option>
            <option value="SUV">SUV</option>
            <option value="Sedan">Sedan</option>
            <option value="Truck / Pickup">Truck / Pickup</option>
            <option value="Luxury">Luxury</option>
            <option value="Compact">Compact</option>
            <option value="Bus / Van">Bus / Van</option>
          </select>
        </div>

        {/* Condition Filter */}
        <div>
          <label className="block text-[10px] font-bold text-[#6B6B6B] uppercase tracking-widest mb-1">
            Condition
          </label>
          <select
            value={filters.condition}
            onChange={(e) => handleChange('condition', e.target.value)}
            className="w-full bg-[#F6F2ED] border border-[#E5DED8] rounded-sm px-3 py-2 text-xs text-[#242424] focus:outline-none focus:border-[#6D1F2B] transition-colors cursor-pointer"
          >
            <option value="All">All Conditions</option>
            <option value="Foreign Used / Tokunbo">Tokunbo (Foreign Used)</option>
            <option value="Nigerian Used">Nigerian Used</option>
            <option value="Brand New">Brand New</option>
          </select>
        </div>

        {/* Transmission Filter */}
        <div>
          <label className="block text-[10px] font-bold text-[#6B6B6B] uppercase tracking-widest mb-1">
            Transmission
          </label>
          <select
            value={filters.transmission}
            onChange={(e) => handleChange('transmission', e.target.value)}
            className="w-full bg-[#F6F2ED] border border-[#E5DED8] rounded-sm px-3 py-2 text-xs text-[#242424] focus:outline-none focus:border-[#6D1F2B] transition-colors cursor-pointer"
          >
            <option value="All">All Transmissions</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
        </div>

      </div>
    </div>
  );
};

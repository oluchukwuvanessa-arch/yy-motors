import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { VehicleCard } from './components/VehicleCard';
import { VehicleFilter } from './components/VehicleFilter';
import { VehicleDetailsModal } from './components/VehicleDetailsModal';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowToBuy } from './components/HowToBuy';
import { Testimonials } from './components/Testimonials';
import { LocationMap } from './components/LocationMap';
import { ContactCTA } from './components/ContactCTA';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { InventoryManagerModal } from './components/InventoryManagerModal';
import { Footer } from './components/Footer';

import { Vehicle, FilterState } from './types';
import { INITIAL_VEHICLES } from './data/vehicles';
import { MessageCircle, ShieldAlert, Sparkles, Car } from 'lucide-react';
import { getGeneralWhatsAppLink, WHATSAPP_NUMBER_DISPLAY } from './lib/whatsapp';

export default function App() {
  // Load vehicles from localStorage if customized, otherwise default to INITIAL_VEHICLES
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    try {
      const saved = localStorage.getItem('yy_motors_vehicles_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load local inventory:', e);
    }
    return INITIAL_VEHICLES;
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('yy_motors_vehicles_v1', JSON.stringify(vehicles));
    } catch (e) {
      console.error('Failed to persist local inventory:', e);
    }
  }, [vehicles]);

  // Modal & Navigation States
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isInventoryManagerOpen, setIsInventoryManagerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    make: 'All',
    category: 'All',
    condition: 'All',
    transmission: 'All',
    fuelType: 'All',
    yearMin: '',
    yearMax: ''
  });

  // Derived Makes list for filter dropdown
  const makesList = useMemo(() => {
    const setOfMakes = new Set<string>();
    vehicles.forEach((v) => setOfMakes.add(v.make));
    return Array.from(setOfMakes).sort();
  }, [vehicles]);

  // Filter Logic
  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      // Search query (matches make, model, year, description, features)
      if (filters.searchQuery.trim() !== '') {
        const q = filters.searchQuery.toLowerCase();
        const fullTitle = `${v.year} ${v.make} ${v.model} ${v.condition} ${v.description}`.toLowerCase();
        if (!fullTitle.includes(q)) return false;
      }

      // Make
      if (filters.make !== 'All' && v.make !== filters.make) {
        return false;
      }

      // Category
      if (filters.category !== 'All' && v.category !== filters.category) {
        return false;
      }

      // Condition
      if (filters.condition !== 'All' && v.condition !== filters.condition) {
        return false;
      }

      // Transmission
      if (filters.transmission !== 'All' && v.transmission !== filters.transmission) {
        return false;
      }

      // Fuel Type
      if (filters.fuelType !== 'All' && v.fuelType !== filters.fuelType) {
        return false;
      }

      return true;
    });
  }, [vehicles, filters]);

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      make: 'All',
      category: 'All',
      condition: 'All',
      transmission: 'All',
      fuelType: 'All',
      yearMin: '',
      yearMax: ''
    });
  };

  const handleAddVehicle = (newVehicle: Vehicle) => {
    setVehicles((prev) => [newVehicle, ...prev]);
  };

  const handleUpdateVehicle = (updatedVehicle: Vehicle) => {
    setVehicles((prev) => prev.map((v) => (v.id === updatedVehicle.id ? updatedVehicle : v)));
  };

  const handleDeleteVehicle = (id: string) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  };

  const handleResetInventory = () => {
    setVehicles(INITIAL_VEHICLES);
    try {
      localStorage.removeItem('yy_motors_vehicles_v1');
    } catch (e) {
      console.error(e);
    }
  };

  const scrollToVehicles = () => {
    const el = document.getElementById('vehicles');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-red-600 selection:text-white">
      
      {/* Header */}
      <Header
        activeSection={activeSection}
        onOpenInventoryManager={() => setIsInventoryManagerOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero onExploreClick={scrollToVehicles} />

        {/* About Section */}
        <About />

        {/* Vehicle Inventory Section */}
        <section id="vehicles" className="py-20 bg-[#161616] border-b border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Heading */}
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 inline-block">
                KADUNA AUTOMOBILE SHOWROOM
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
                Our Vehicles
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed uppercase tracking-widest opacity-80">
                Premium Kaduna Selection • Physical Inspections Welcomed
              </p>
            </div>

            {/* Filter Bar */}
            <VehicleFilter
              filters={filters}
              onFilterChange={setFilters}
              onResetFilters={handleResetFilters}
              makesList={makesList}
              totalResults={filteredVehicles.length}
            />

            {/* Vehicle Grid */}
            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredVehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    onViewDetails={setSelectedVehicle}
                  />
                ))}
              </div>
            ) : (
              /* No Results Box */
              <div className="p-12 text-center bg-neutral-900 rounded-2xl border border-neutral-800 space-y-4 max-w-md mx-auto my-8">
                <Car className="w-12 h-12 text-neutral-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">No vehicles found matching filters</h3>
                <p className="text-xs text-neutral-400">
                  Try adjusting your search query, selecting 'All Makes', or resetting the filter options.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Dealership Note for Inventory */}
            <div className="mt-12 p-4 rounded-xl bg-neutral-900/80 border border-neutral-800/80 text-neutral-400 text-xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  Replace these placeholder vehicles with the dealership's actual inventory.
                </span>
              </div>
              <a
                href={getGeneralWhatsAppLink('Hello Y.Y Motors Nig. Ltd, I am looking for a specific vehicle that is not currently listed on your website.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline font-semibold flex items-center gap-1 shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Request Custom Vehicle Search via WhatsApp</span>
              </a>
            </div>

          </div>
        </section>

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* How To Buy */}
        <HowToBuy />

        {/* Testimonials */}
        <Testimonials />

        {/* Location & Map */}
        <LocationMap />

        {/* Contact CTA */}
        <ContactCTA />

      </main>

      {/* Persistent Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Vehicle Details Modal */}
      <VehicleDetailsModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />

      {/* Dealership Inventory Manager Staff Modal */}
      <InventoryManagerModal
        isOpen={isInventoryManagerOpen}
        onClose={() => setIsInventoryManagerOpen(false)}
        vehicles={vehicles}
        onAddVehicle={handleAddVehicle}
        onUpdateVehicle={handleUpdateVehicle}
        onDeleteVehicle={handleDeleteVehicle}
        onResetInventory={handleResetInventory}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}

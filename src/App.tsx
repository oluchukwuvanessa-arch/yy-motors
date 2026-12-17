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
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

import { Vehicle, FilterState } from './types';
import { fetchCarsFromSupabase } from './lib/carsService';
import { MessageCircle, ShieldAlert, Car, Database } from 'lucide-react';
import { getGeneralWhatsAppLink } from './lib/whatsapp';

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loadingCars, setLoadingCars] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<'supabase' | 'local'>('supabase');

  // Modal & Admin Route States
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState('home');

  // Check Hash and Pathname for /admin, /admin/login, /admin/dashboard, #admin route
  useEffect(() => {
    const handleLocationCheck = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path.startsWith('/admin') || hash.startsWith('#admin')) {
        setIsAdminOpen(true);
      }
    };

    handleLocationCheck();
    window.addEventListener('hashchange', handleLocationCheck);
    window.addEventListener('popstate', handleLocationCheck);
    return () => {
      window.removeEventListener('hashchange', handleLocationCheck);
      window.removeEventListener('popstate', handleLocationCheck);
    };
  }, []);

  // Fetch cars dynamically from Supabase
  const loadCars = async () => {
    setLoadingCars(true);
    const result = await fetchCarsFromSupabase();
    setVehicles(result.data);
    setDataSource(result.source);
    setLoadingCars(false);
  };

  useEffect(() => {
    loadCars();
  }, []);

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

  const scrollToVehicles = () => {
    const el = document.getElementById('vehicles');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F2ED] text-[#242424] flex flex-col selection:bg-[#6D1F2B] selection:text-white">
      
      {/* Header */}
      <Header
        activeSection={activeSection}
        onOpenInventoryManager={() => setIsAdminOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero onExploreClick={scrollToVehicles} />

        {/* About Section */}
        <About />

        {/* Vehicle Inventory Section */}
        <section id="vehicles" className="py-20 bg-[#F6F2ED] border-b border-[#E5DED8] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Heading */}
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1F2B] inline-block">
                  KADUNA AUTOMOBILE SHOWROOM
                </span>
                <span className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-sm bg-white text-[#242424] border border-[#E5DED8] flex items-center gap-1 shadow-xs">
                  <Database className="w-3 h-3 text-[#6D1F2B]" />
                  <span>Supabase Live Inventory</span>
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#242424] tracking-tight font-sans">
                Our Vehicles
              </h2>
              <p className="text-[#6B6B6B] text-xs sm:text-sm leading-relaxed uppercase tracking-widest">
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
            {loadingCars ? (
              <div className="py-20 text-center space-y-3">
                <div className="w-8 h-8 border-2 border-[#6D1F2B] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#6B6B6B]">
                  Syncing live inventory from Supabase...
                </p>
              </div>
            ) : filteredVehicles.length > 0 ? (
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
              <div className="p-12 text-center bg-white rounded-sm border border-[#E5DED8] space-y-4 max-w-md mx-auto my-8 shadow-sm">
                <Car className="w-12 h-12 text-[#6B6B6B] mx-auto" />
                <h3 className="text-base font-bold uppercase tracking-wider text-[#242424]">No vehicles found</h3>
                <p className="text-xs text-[#6B6B6B] uppercase tracking-widest">
                  Try adjusting your search query, selecting 'All Makes', or resetting the filter options.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#6D1F2B] hover:bg-[#48141C] text-white text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-sm transition-all shadow"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Dealership Note for Inventory */}
            <div className="mt-12 p-4 rounded-sm bg-white border border-[#E5DED8] text-[#6B6B6B] text-xs flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#6D1F2B] shrink-0" />
                <span className="uppercase tracking-widest text-[10px]">
                  Looking for a specific car model or custom specs? Contact our Kaduna showroom directly.
                </span>
              </div>
              <a
                href={getGeneralWhatsAppLink('Hello Y.Y Motors Nig. Ltd, I am looking for a specific vehicle that is not currently listed on your website.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6D1F2B] hover:text-[#48141C] hover:underline font-bold uppercase tracking-widest text-[10px] flex items-center gap-1 shrink-0 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#6D1F2B]" />
                <span>Request Custom Vehicle Search</span>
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

      {/* Supabase Protected Admin Dashboard */}
      {isAdminOpen && (
        <AdminDashboard
          onClose={handleCloseAdmin}
          onInventoryUpdated={loadCars}
        />
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
}

import { supabase, isSupabaseConfigured } from './supabase';
import { Vehicle, VehicleCategory, VehicleCondition, TransmissionType, FuelType } from '../types';
import { INITIAL_VEHICLES } from '../data/vehicles';

const LOCAL_STORAGE_KEY = 'yy_motors_vehicles_backup';

// Helper to load fallback vehicles from local storage or default initial array
export const getLocalVehicles = (): Vehicle[] => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((v: Vehicle) => ({
          ...v,
          availability: v.availability || (v.isAvailable ? 'available' : 'sold'),
          isAvailable: v.availability ? v.availability === 'available' : v.isAvailable !== false
        }));
      }
    }
  } catch (err) {
    console.warn('Error reading local storage vehicles:', err);
  }
  return INITIAL_VEHICLES.map(v => ({
    ...v,
    availability: v.availability || 'available',
    isAvailable: true
  }));
};

// Helper to save fallback vehicles to local storage
export const saveLocalVehicles = (vehicles: Vehicle[]): void => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(vehicles));
  } catch (err) {
    console.warn('Error saving local vehicles:', err);
  }
};

// Map database row from Supabase to Vehicle frontend interface
export const mapDbToVehicle = (row: Record<string, any>): Vehicle => {
  const images = Array.isArray(row.images)
    ? row.images
    : typeof row.images === 'string'
      ? JSON.parse(row.images || '[]')
      : [];

  const features = Array.isArray(row.features)
    ? row.features
    : typeof row.features === 'string'
      ? JSON.parse(row.features || '[]')
      : [];

  const avail = row.availability === 'sold' ? 'sold' : 'available';

  return {
    id: String(row.id),
    make: row.make || 'Toyota',
    model: row.model || '',
    year: Number(row.year) || new Date().getFullYear(),
    category: (row.category || 'SUV') as VehicleCategory,
    condition: (row.condition || 'Foreign Used / Tokunbo') as VehicleCondition,
    transmission: (row.transmission || 'Automatic') as TransmissionType,
    fuelType: (row.fuel_type || row.fuelType || 'Petrol') as FuelType,
    mileage: row.mileage || '0 km',
    engine: row.engine || 'Standard Engine',
    exteriorColor: row.color || row.exterior_color || row.exteriorColor || 'Black',
    interiorColor: row.interior_color || row.interiorColor || 'Leather',
    drivetrain: row.drivetrain || 'AWD',
    description: row.description || '',
    features: features.length > 0 ? features : ['Air Conditioning', 'Power Windows'],
    images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=80'],
    featured: Boolean(row.featured),
    availability: avail,
    isAvailable: avail === 'available',
    dateAdded: row.created_at ? new Date(row.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    created_at: row.created_at,
    updated_at: row.updated_at
  };
};

// Map Vehicle frontend interface to database object for Supabase insertion/update
export const mapVehicleToDb = (vehicle: Partial<Vehicle>) => {
  return {
    make: vehicle.make,
    model: vehicle.model,
    year: vehicle.year,
    category: vehicle.category || 'SUV',
    condition: vehicle.condition,
    transmission: vehicle.transmission,
    fuel_type: vehicle.fuelType,
    mileage: vehicle.mileage,
    color: vehicle.exteriorColor,
    engine: vehicle.engine || '',
    interior_color: vehicle.interiorColor || '',
    drivetrain: vehicle.drivetrain || '',
    description: vehicle.description || '',
    features: vehicle.features || [],
    images: vehicle.images || [],
    featured: vehicle.featured ?? false,
    availability: vehicle.availability || (vehicle.isAvailable ? 'available' : 'sold'),
    updated_at: new Date().toISOString()
  };
};

// Fetch all cars from Supabase
export const fetchCarsFromSupabase = async (): Promise<{ data: Vehicle[]; source: 'supabase' | 'local'; error?: string }> => {
  if (!isSupabaseConfigured()) {
    return { data: getLocalVehicles(), source: 'local', error: 'Supabase credentials not configured' };
  }

  try {
    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch error, using local fallback:', error.message);
      return { data: getLocalVehicles(), source: 'local', error: error.message };
    }

    if (!data || data.length === 0) {
      // If Supabase table is empty, seed local initial vehicles to local state
      return { data: getLocalVehicles(), source: 'supabase' };
    }

    const mapped = data.map(mapDbToVehicle);
    return { data: mapped, source: 'supabase' };
  } catch (err: any) {
    console.error('Error fetching cars from Supabase:', err);
    return { data: getLocalVehicles(), source: 'local', error: err?.message || 'Network error' };
  }
};

// Add a new vehicle to Supabase
export const addCarToSupabase = async (vehicle: Omit<Vehicle, 'id'>): Promise<{ success: boolean; data?: Vehicle; error?: string }> => {
  const dbRecord = mapVehicleToDb(vehicle);

  if (!isSupabaseConfigured()) {
    // Local fallback creation
    const newVehicle: Vehicle = {
      ...vehicle,
      id: `local-${Date.now()}`,
      availability: vehicle.availability || 'available',
      isAvailable: vehicle.availability === 'available',
      dateAdded: new Date().toISOString().split('T')[0]
    };
    const current = getLocalVehicles();
    const updated = [newVehicle, ...current];
    saveLocalVehicles(updated);
    return { success: true, data: newVehicle };
  }

  try {
    const { data, error } = await supabase
      .from('cars')
      .insert([dbRecord])
      .select()
      .single();

    if (error) {
      console.error('Error inserting car to Supabase:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: mapDbToVehicle(data) };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to save car' };
  }
};

// Update existing vehicle in Supabase
export const updateCarInSupabase = async (id: string, vehicle: Partial<Vehicle>): Promise<{ success: boolean; data?: Vehicle; error?: string }> => {
  const dbRecord = mapVehicleToDb(vehicle);

  if (!isSupabaseConfigured() || id.startsWith('local-') || id.startsWith('yy-veh-')) {
    // Local fallback update
    const current = getLocalVehicles();
    const index = current.findIndex(v => v.id === id);
    if (index !== -1) {
      const updatedVehicle = {
        ...current[index],
        ...vehicle,
        availability: vehicle.availability || current[index].availability || 'available',
        isAvailable: vehicle.availability ? vehicle.availability === 'available' : current[index].isAvailable
      };
      current[index] = updatedVehicle;
      saveLocalVehicles(current);
      return { success: true, data: updatedVehicle };
    }
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Vehicle not found locally' };
    }
  }

  try {
    const { data, error } = await supabase
      .from('cars')
      .update(dbRecord)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating car in Supabase:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: mapDbToVehicle(data) };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to update vehicle' };
  }
};

// Delete vehicle from Supabase
export const deleteCarFromSupabase = async (id: string): Promise<{ success: boolean; error?: string }> => {
  if (!isSupabaseConfigured() || id.startsWith('local-') || id.startsWith('yy-veh-')) {
    const current = getLocalVehicles();
    const filtered = current.filter(v => v.id !== id);
    saveLocalVehicles(filtered);
    if (!isSupabaseConfigured()) {
      return { success: true };
    }
  }

  try {
    const { error } = await supabase
      .from('cars')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting car from Supabase:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to delete vehicle' };
  }
};

// Toggle vehicle availability ('available' | 'sold')
export const toggleAvailabilityInSupabase = async (id: string, availability: 'available' | 'sold'): Promise<{ success: boolean; error?: string }> => {
  return updateCarInSupabase(id, { availability, isAvailable: availability === 'available' });
};

// Toggle vehicle featured status
export const toggleFeaturedInSupabase = async (id: string, featured: boolean): Promise<{ success: boolean; error?: string }> => {
  return updateCarInSupabase(id, { featured });
};

// Upload image file to Supabase Storage bucket `car-images`
export const uploadCarImageToSupabase = async (file: File): Promise<{ url?: string; error?: string }> => {
  if (!isSupabaseConfigured()) {
    return { error: 'Supabase storage requires VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to be configured in .env' };
  }

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    const filePath = `vehicles/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('car-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (uploadError) {
      console.error('Supabase image upload error:', uploadError);
      return { error: uploadError.message };
    }

    // Get public URL for uploaded file
    const { data } = supabase.storage
      .from('car-images')
      .getPublicUrl(filePath);

    if (!data?.publicUrl) {
      return { error: 'Failed to retrieve public URL for uploaded image' };
    }

    return { url: data.publicUrl };
  } catch (err: any) {
    return { error: err?.message || 'Failed to upload image' };
  }
};

// Seed initial dataset to Supabase table if user clicks "Seed Default Data" in admin dashboard
export const seedInitialVehiclesToSupabase = async (): Promise<{ count: number; error?: string }> => {
  if (!isSupabaseConfigured()) {
    saveLocalVehicles(INITIAL_VEHICLES);
    return { count: INITIAL_VEHICLES.length };
  }

  try {
    const formatted = INITIAL_VEHICLES.map(v => mapVehicleToDb(v));
    const { data, error } = await supabase
      .from('cars')
      .insert(formatted)
      .select();

    if (error) {
      return { count: 0, error: error.message };
    }

    return { count: data?.length || 0 };
  } catch (err: any) {
    return { count: 0, error: err?.message || 'Failed to seed database' };
  }
};

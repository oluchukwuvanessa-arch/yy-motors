export type TransmissionType = 'Automatic' | 'Manual' | 'CVT';
export type FuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
export type VehicleCondition = 'Foreign Used / Tokunbo' | 'Nigerian Used' | 'Brand New';
export type VehicleCategory = 'SUV' | 'Sedan' | 'Truck / Pickup' | 'Luxury' | 'Compact' | 'Hatchback' | 'Bus / Van';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  condition: VehicleCondition;
  transmission: TransmissionType;
  fuelType: FuelType;
  mileage: string; // e.g. "42,000 km"
  engine: string; // e.g. "3.5L V6"
  exteriorColor: string; // e.g. "Pearl White"
  interiorColor: string; // e.g. "Beige Leather"
  drivetrain: string; // e.g. "AWD" or "4WD" or "FWD"
  description: string;
  features: string[];
  images: string[];
  featured?: boolean;
  availability?: 'available' | 'sold';
  isAvailable: boolean; // computed or synchronized from availability === 'available'
  dateAdded: string;
  isPlaceholder?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface FilterState {
  searchQuery: string;
  make: string;
  category: string;
  condition: string;
  transmission: string;
  fuelType: string;
  yearMin: string;
  yearMax: string;
}

export interface Testimonial {
  id: string;
  title: string;
  quote: string;
  rating: number;
  isPlaceholder: boolean;
}

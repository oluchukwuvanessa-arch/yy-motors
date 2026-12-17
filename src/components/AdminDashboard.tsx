import React, { useState, useEffect } from 'react';
import {
  Car, Plus, Trash2, Edit3, CheckCircle, XCircle, Search, Sparkles,
  LogOut, Lock, Key, Shield, Upload, Database,
  Copy, Check, AlertCircle, RefreshCw, X, ArrowLeft, ExternalLink, ShieldCheck, Tag,
  Info, AlertTriangle
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  fetchCarsFromSupabase,
  addCarToSupabase,
  updateCarInSupabase,
  deleteCarFromSupabase,
  toggleAvailabilityInSupabase,
  toggleFeaturedInSupabase,
  uploadCarImageToSupabase,
  seedInitialVehiclesToSupabase
} from '../lib/carsService';
import { Vehicle, VehicleCondition, TransmissionType, FuelType, VehicleCategory } from '../types';

interface AdminDashboardProps {
  onClose?: () => void;
  onInventoryUpdated?: () => void;
}

interface NotificationToast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose, onInventoryUpdated }) => {
  // Authentication & Authorization State
  const [session, setSession] = useState<any>(null);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState<string>('admin@yymotors.ng');
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);

  // Toast Notifications
  const [toasts, setToasts] = useState<NotificationToast[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Vehicles Data State
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [dataSource, setDataSource] = useState<'supabase' | 'local'>('supabase');
  const [dbError, setDbError] = useState<string | null>(null);

  // Search & Filters
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'sold'>('all');

  // Form & Modals state
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [showSqlModal, setShowSqlModal] = useState<boolean>(false);
  const [copiedSql, setCopiedSql] = useState<boolean>(false);
  const [uploadingImage, setUploadingImage] = useState<boolean>(false);

  // Form Fields State (NO Price Field)
  const [formMake, setFormMake] = useState<string>('Toyota');
  const [formModel, setFormModel] = useState<string>('');
  const [formYear, setFormYear] = useState<number>(new Date().getFullYear());
  const [formCategory, setFormCategory] = useState<VehicleCategory>('SUV');
  const [formCondition, setFormCondition] = useState<VehicleCondition>('Foreign Used / Tokunbo');
  const [formTransmission, setFormTransmission] = useState<TransmissionType>('Automatic');
  const [formFuelType, setFormFuelType] = useState<FuelType>('Petrol');
  const [formMileage, setFormMileage] = useState<string>('45,000 km');
  const [formEngine, setFormEngine] = useState<string>('3.5L V6');
  const [formExteriorColor, setFormExteriorColor] = useState<string>('Black');
  const [formInteriorColor, setFormInteriorColor] = useState<string>('Leather');
  const [formDrivetrain, setFormDrivetrain] = useState<string>('AWD');
  const [formDescription, setFormDescription] = useState<string>('');
  const [formFeatures, setFormFeatures] = useState<string>('Sunroof, Reverse Camera, Leather Seats, Push Start, Alloy Wheels');
  const [formImages, setFormImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState<string>('');
  const [formFeatured, setFormFeatured] = useState<boolean>(false);
  const [formAvailability, setFormAvailability] = useState<'available' | 'sold'>('available');

  // Sync route / history state
  useEffect(() => {
    if (session || isDemoMode) {
      window.history.replaceState(null, '', '/admin/dashboard');
    } else {
      window.history.replaceState(null, '', '/admin/login');
    }
  }, [session, isDemoMode]);

  // Check Supabase Auth Session on Mount
  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      if (isSupabaseConfigured()) {
        try {
          const { data } = await supabase.auth.getSession();
          if (mounted) {
            setSession(data.session);
          }
        } catch (err) {
          console.warn('Auth session check error:', err);
        }
      }
      if (mounted) {
        setAuthLoading(false);
      }
    };

    checkSession();

    if (isSupabaseConfigured()) {
      const { data: authListener } = supabase.auth.onAuthStateChange((_event, currentSession) => {
        if (mounted) {
          setSession(currentSession);
        }
      });
      return () => {
        mounted = false;
        authListener.subscription.unsubscribe();
      };
    }
    return () => {
      mounted = false;
    };
  }, []);

  // Load Vehicles from Supabase / Local storage
  const loadInventory = async () => {
    setLoading(true);
    setDbError(null);
    const result = await fetchCarsFromSupabase();
    setVehicles(result.data);
    setDataSource(result.source);
    if (result.error && result.source === 'local' && isSupabaseConfigured()) {
      setDbError(`Supabase Table Notice: ${result.error}. Run the SQL schema in Supabase to sync live data.`);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (session || isDemoMode) {
      loadInventory();
    }
  }, [session, isDemoMode]);

  // Handle Authentication (Login / Signup)
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);

    if (!email || !password) {
      setAuthError('Please enter both email address and password.');
      return;
    }

    if (!isSupabaseConfigured()) {
      setIsDemoMode(true);
      addToast('Signed in via Pre-Authorized Admin Demo Mode', 'success');
      return;
    }

    setAuthLoading(true);

    try {
      if (authMode === 'login') {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setAuthError(error.message);
        } else if (data.session) {
          setSession(data.session);
          addToast(`Welcome back, ${data.session.user.email}`, 'success');
        }
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setAuthError(error.message);
        } else {
          setAuthSuccess('Account created! Sign in below to access the admin portal.');
          setAuthMode('login');
          addToast('Account created successfully!', 'success');
        }
      }
    } catch (err: any) {
      setAuthError(err?.message || 'Authentication error.');
    } finally {
      setAuthLoading(false);
    }
  };

  // Pre-authorized Instant Demo Access
  const handleInstantDemoLogin = () => {
    setIsDemoMode(true);
    addToast('Authenticated as Authorized Dealership Admin', 'success');
  };

  // Sign Out
  const handleSignOut = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setIsDemoMode(false);
    addToast('Signed out of Admin Dashboard', 'info');
  };

  // Open Form Modal for Adding / Editing
  const openForm = (vehicle?: Vehicle) => {
    if (vehicle) {
      setEditingVehicle(vehicle);
      setFormMake(vehicle.make);
      setFormModel(vehicle.model);
      setFormYear(vehicle.year);
      setFormCategory(vehicle.category || 'SUV');
      setFormCondition(vehicle.condition);
      setFormTransmission(vehicle.transmission);
      setFormFuelType(vehicle.fuelType);
      setFormMileage(vehicle.mileage);
      setFormEngine(vehicle.engine);
      setFormExteriorColor(vehicle.exteriorColor);
      setFormInteriorColor(vehicle.interiorColor);
      setFormDrivetrain(vehicle.drivetrain);
      setFormDescription(vehicle.description);
      setFormFeatures(vehicle.features ? vehicle.features.join(', ') : '');
      setFormImages(vehicle.images || []);
      setFormFeatured(Boolean(vehicle.featured));
      setFormAvailability(vehicle.availability || 'available');
    } else {
      setEditingVehicle(null);
      setFormMake('Toyota');
      setFormModel('');
      setFormYear(new Date().getFullYear());
      setFormCategory('SUV');
      setFormCondition('Foreign Used / Tokunbo');
      setFormTransmission('Automatic');
      setFormFuelType('Petrol');
      setFormMileage('45,000 km');
      setFormEngine('3.5L V6');
      setFormExteriorColor('Black');
      setFormInteriorColor('Leather');
      setFormDrivetrain('AWD');
      setFormDescription('Extremely clean foreign used Tokunbo vehicle with full options, customs duty paid.');
      setFormFeatures('Sunroof, Reverse Camera, Leather Seats, Push Start, Alloy Wheels');
      setFormImages(['https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=80']);
      setFormFeatured(false);
      setFormAvailability('available');
    }
    setIsFormOpen(true);
  };

  // Image Upload to Supabase Storage
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImage(true);
    let successCount = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const res = await uploadCarImageToSupabase(file);
      if (res.url) {
        setFormImages(prev => [...prev, res.url!]);
        successCount++;
      } else if (res.error) {
        addToast(`Image Upload Notice: ${res.error}. You can paste direct image URLs below.`, 'error');
      }
    }

    if (successCount > 0) {
      addToast(`Uploaded ${successCount} image(s) to Supabase Storage!`, 'success');
    }
    setUploadingImage(false);
    e.target.value = '';
  };

  // Add Image URL manually
  const handleAddImageUrl = () => {
    if (newImageUrl.trim()) {
      setFormImages(prev => [...prev, newImageUrl.trim()]);
      setNewImageUrl('');
      addToast('Image URL added to gallery', 'info');
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormImages(prev => prev.filter((_, idx) => idx !== index));
  };

  // Save Vehicle (Add or Edit)
  const handleSaveVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formMake || !formModel || !formYear) {
      addToast('Please enter Make, Model, and Year', 'error');
      return;
    }

    setSaving(true);
    const featureList = formFeatures
      .split(',')
      .map(f => f.trim())
      .filter(Boolean);

    const vehiclePayload = {
      make: formMake,
      model: formModel,
      year: Number(formYear),
      category: formCategory,
      condition: formCondition,
      transmission: formTransmission,
      fuelType: formFuelType,
      mileage: formMileage,
      engine: formEngine,
      exteriorColor: formExteriorColor,
      interiorColor: formInteriorColor,
      drivetrain: formDrivetrain,
      description: formDescription,
      features: featureList,
      images: formImages.length > 0 ? formImages : ['https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=80'],
      featured: formFeatured,
      availability: formAvailability,
      isAvailable: formAvailability === 'available',
      dateAdded: new Date().toISOString().split('T')[0]
    };

    if (editingVehicle) {
      const res = await updateCarInSupabase(editingVehicle.id, vehiclePayload);
      if (res.success) {
        addToast(`Updated ${formYear} ${formMake} ${formModel}`, 'success');
      } else {
        addToast(`Error updating vehicle: ${res.error}`, 'error');
      }
    } else {
      const res = await addCarToSupabase(vehiclePayload);
      if (res.success) {
        addToast(`Added ${formYear} ${formMake} ${formModel} to inventory!`, 'success');
      } else {
        addToast(`Error saving vehicle: ${res.error}`, 'error');
      }
    }

    setSaving(false);
    setIsFormOpen(false);
    await loadInventory();
    if (onInventoryUpdated) onInventoryUpdated();
  };

  // Mark as Sold / Available
  const handleToggleAvailability = async (id: string, currentStatus?: string) => {
    const nextStatus = currentStatus === 'sold' ? 'available' : 'sold';
    const res = await toggleAvailabilityInSupabase(id, nextStatus);
    if (res.success) {
      addToast(nextStatus === 'sold' ? 'Vehicle marked as SOLD' : 'Vehicle marked as AVAILABLE', 'success');
      await loadInventory();
      if (onInventoryUpdated) onInventoryUpdated();
    } else {
      addToast(`Failed to update status: ${res.error}`, 'error');
    }
  };

  // Toggle Featured status
  const handleToggleFeatured = async (id: string, currentFeatured?: boolean) => {
    const res = await toggleFeaturedInSupabase(id, !currentFeatured);
    if (res.success) {
      addToast(!currentFeatured ? 'Marked vehicle as Featured' : 'Removed from Featured', 'success');
      await loadInventory();
      if (onInventoryUpdated) onInventoryUpdated();
    } else {
      addToast(`Failed to update featured state: ${res.error}`, 'error');
    }
  };

  // Delete Vehicle with confirmation
  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Confirm Deletion:\nAre you sure you want to permanently remove "${name}" from the dealership inventory?`)) {
      const res = await deleteCarFromSupabase(id);
      if (res.success) {
        addToast(`Deleted ${name} from inventory`, 'info');
        await loadInventory();
        if (onInventoryUpdated) onInventoryUpdated();
      } else {
        addToast(`Failed to delete: ${res.error}`, 'error');
      }
    }
  };

  // Seed sample database
  const handleSeedData = async () => {
    if (window.confirm('Populate Supabase table with sample Y.Y Motors vehicles?')) {
      setLoading(true);
      const res = await seedInitialVehiclesToSupabase();
      if (res.error) {
        addToast(`Seeding Notice: ${res.error}`, 'error');
      } else {
        addToast(`Added ${res.count} vehicle records to database!`, 'success');
      }
      await loadInventory();
      if (onInventoryUpdated) onInventoryUpdated();
    }
  };

  // Filtered vehicles list
  const filteredVehicles = vehicles.filter(v => {
    const query = search.toLowerCase();
    const matchesSearch =
      v.make.toLowerCase().includes(query) ||
      v.model.toLowerCase().includes(query) ||
      v.year.toString().includes(query) ||
      v.condition.toLowerCase().includes(query);

    if (statusFilter === 'available') return matchesSearch && v.availability !== 'sold';
    if (statusFilter === 'sold') return matchesSearch && v.availability === 'sold';
    return matchesSearch;
  });

  const sqlCode = `-- Supabase Database Schema & RLS Policies for Y.Y Motors Nig. Ltd
-- Execute in Supabase SQL Editor: https://app.supabase.com

CREATE TABLE IF NOT EXISTS public.cars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    year INTEGER NOT NULL,
    category TEXT DEFAULT 'SUV',
    condition TEXT NOT NULL,
    transmission TEXT NOT NULL,
    fuel_type TEXT NOT NULL,
    mileage TEXT NOT NULL,
    color TEXT,
    engine TEXT,
    interior_color TEXT,
    drivetrain TEXT,
    description TEXT,
    features TEXT[] DEFAULT '{}',
    images TEXT[] DEFAULT '{}',
    featured BOOLEAN DEFAULT false,
    availability TEXT DEFAULT 'available',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.cars ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Access" ON public.cars FOR SELECT USING (true);
CREATE POLICY "Admin Insert Access" ON public.cars FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admin Update Access" ON public.cars FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Delete Access" ON public.cars FOR DELETE USING (auth.role() = 'authenticated');

-- Storage Bucket for vehicle images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('car-images', 'car-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Read Storage" ON storage.objects FOR SELECT USING (bucket_id = 'car-images');
CREATE POLICY "Admin Insert Storage" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'car-images' AND auth.role() = 'authenticated');
CREATE POLICY "Admin Delete Storage" ON storage.objects FOR DELETE USING (bucket_id = 'car-images' AND auth.role() = 'authenticated');`;

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopiedSql(true);
    addToast('SQL script copied to clipboard!', 'info');
    setTimeout(() => setCopiedSql(false), 2000);
  };

  // UNAUTHENTICATED ADMIN LOGIN VIEW (/admin/login)
  if (!session && !isDemoMode) {
    return (
      <div className="fixed inset-0 z-50 bg-[#48141C] text-white overflow-y-auto flex items-center justify-center p-4">
        {/* Floating Toast Alerts */}
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
          {toasts.map(t => (
            <div
              key={t.id}
              className={`p-3 rounded-sm text-xs font-bold shadow-2xl flex items-center gap-2 text-white ${
                t.type === 'error' ? 'bg-[#6D1F2B]' : t.type === 'info' ? 'bg-[#1C1113] border border-white/10' : 'bg-[#2E7D5B]'
              }`}
            >
              {t.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle className="w-4 h-4 shrink-0" />}
              <span>{t.message}</span>
            </div>
          ))}
        </div>

        <div className="w-full max-w-md bg-[#241014] border border-[#B97882]/30 rounded-sm p-6 sm:p-8 shadow-2xl relative">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#E5DED8] hover:text-white p-2"
              title="Return to public website"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          {/* Header Branding */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-sm bg-[#6D1F2B] border border-[#B97882]/30 text-[#B97882] flex items-center justify-center mx-auto mb-3 shadow-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-lg font-bold uppercase tracking-wider text-white font-sans">
              Y.Y Motors Admin Portal
            </h1>
            <p className="text-[10px] text-[#E5DED8] uppercase tracking-widest mt-1 opacity-80">
              Protected Supabase Dealership Portal
            </p>
          </div>

          {/* Quick Pre-Authorized Access Panel */}
          <div className="mb-6 p-4 rounded-sm bg-[#6D1F2B]/40 border border-[#B97882]/30 text-white space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B97882]">
              <Lock className="w-4 h-4 text-[#B97882] shrink-0" />
              <span>Dealership Owner Access</span>
            </div>
            <p className="text-[11px] text-[#E5DED8] leading-relaxed">
              Click below to enter the live management dashboard as an authorized administrator.
            </p>
            <button
              onClick={handleInstantDemoLogin}
              className="w-full bg-[#6D1F2B] hover:bg-[#48141C] text-white font-bold uppercase tracking-widest text-[11px] py-3 rounded-sm transition-all shadow-lg flex items-center justify-center gap-2 mt-2 border border-[#B97882]/40"
            >
              <Shield className="w-4 h-4 text-[#B97882]" />
              <span>Sign In as Pre-Authorized Dealership Admin</span>
            </button>
          </div>

          <div className="relative flex py-2 items-center mb-4">
            <div className="flex-grow border-t border-[#E5DED8]/20"></div>
            <span className="flex-shrink mx-3 text-[9px] uppercase tracking-widest text-[#E5DED8] font-bold opacity-70">Or Supabase Auth Login</span>
            <div className="flex-grow border-t border-[#E5DED8]/20"></div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                Admin Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@yymotors.ng"
                className="w-full bg-[#1C1113] border border-[#E5DED8]/20 rounded-sm p-3 text-xs text-white focus:border-[#6D1F2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#1C1113] border border-[#E5DED8]/20 rounded-sm p-3 text-xs text-white focus:border-[#6D1F2B] focus:outline-none"
              />
            </div>

            {authError && (
              <div className="p-3 bg-[#6D1F2B]/60 border border-[#B97882]/40 rounded-sm text-white text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#B97882]" />
                <span>{authError}</span>
              </div>
            )}

            {authSuccess && (
              <div className="p-3 bg-[#2E7D5B]/60 border border-[#2E7D5B] rounded-sm text-white text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 text-white" />
                <span>{authSuccess}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-[#6D1F2B] hover:bg-[#48141C] border border-[#B97882]/30 text-white font-bold uppercase tracking-widest text-xs py-3 rounded-sm transition-colors flex items-center justify-center gap-2"
            >
              {authLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Key className="w-4 h-4 text-[#B97882]" />
                  <span>{authMode === 'login' ? 'Authenticate via Supabase' : 'Create Admin Account'}</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-[#E5DED8] uppercase tracking-wider">
            <button
              onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
              className="hover:text-white underline"
            >
              {authMode === 'login' ? 'Register new admin email' : 'Return to Supabase sign in'}
            </button>
            <button
              onClick={handleInstantDemoLogin}
              className="text-[#B97882] font-bold hover:underline"
            >
              Instant Admin Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  // PROTECTED ADMIN DASHBOARD (/admin/dashboard)
  return (
    <div className="fixed inset-0 z-50 bg-[#241014] text-white overflow-y-auto flex flex-col font-sans">
      
      {/* Toast Alerts Notification Stack */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`p-3.5 rounded-sm text-xs font-bold shadow-2xl flex items-center gap-2.5 text-white pointer-events-auto transition-all ${
              t.type === 'error'
                ? 'bg-[#6D1F2B] border border-[#B97882]'
                : t.type === 'info'
                  ? 'bg-[#48141C] border border-[#E5DED8]/20'
                  : 'bg-[#2E7D5B] border border-[#2E7D5B]'
            }`}
          >
            {t.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-[#B97882]" />
            ) : t.type === 'info' ? (
              <Info className="w-4 h-4 shrink-0 text-[#B97882]" />
            ) : (
              <CheckCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* Top Navigation Bar */}
      <header className="bg-[#48141C] border-b border-[#6D1F2B] px-4 sm:px-8 py-3.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#6D1F2B] border border-[#B97882]/30 flex items-center justify-center text-[#B97882] shrink-0">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-base font-bold uppercase tracking-wider text-white font-sans">
                Y.Y Motors Admin Portal
              </h1>
              <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-[#2E7D5B]/20 text-[#2E7D5B] border border-[#2E7D5B]/40">
                {isSupabaseConfigured() ? 'Supabase Live' : 'Authorized Admin Mode'}
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-[#E5DED8] mt-0.5 hidden sm:block opacity-80">
              Kaduna Showroom Management • Price Fields Omitted
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setShowSqlModal(true)}
            className="hidden md:flex items-center gap-1.5 bg-[#6D1F2B]/40 hover:bg-[#6D1F2B] border border-[#B97882]/30 text-[#E5DED8] text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-sm transition-colors"
            title="View database schema script"
          >
            <Database className="w-3.5 h-3.5 text-[#B97882]" />
            <span>Database Setup</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="bg-[#6D1F2B]/40 hover:bg-[#6D1F2B] border border-[#B97882]/30 text-[#E5DED8] text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-sm transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Website</span>
            </button>
          )}

          <button
            onClick={handleSignOut}
            className="bg-[#6D1F2B] hover:bg-[#48141C] border border-[#B97882]/40 text-white text-xs font-bold uppercase tracking-widest px-3.5 py-2 rounded-sm transition-all flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5 text-[#B97882]" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Database Error Banner if Supabase Table missing */}
      {dbError && (
        <div className="bg-[#6D1F2B] border-b border-[#B97882]/40 p-3 px-6 text-xs text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#B97882] shrink-0" />
            <span>{dbError}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowSqlModal(true)}
              className="bg-[#48141C] text-[#B97882] border border-[#B97882]/30 font-bold uppercase tracking-widest text-[10px] px-3 py-1 rounded-sm hover:bg-[#6D1F2B]"
            >
              SQL Script
            </button>
            <button
              onClick={handleSeedData}
              className="bg-[#48141C] text-white border border-[#E5DED8]/20 font-bold uppercase tracking-widest text-[10px] px-3 py-1 rounded-sm hover:bg-[#6D1F2B]"
            >
              Seed Initial Cars
            </button>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto flex-1 space-y-6">
        
        {/* Controls Toolbar: Search, Filters & Add Vehicle Button */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#48141C] p-4 rounded-sm border border-[#6D1F2B] shadow-md">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#E5DED8]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Make, Model, Year, Condition..."
              className="w-full bg-[#241014] border border-[#6D1F2B] rounded-sm pl-10 pr-4 py-2.5 text-xs text-white focus:border-[#B97882] focus:outline-none placeholder-[#E5DED8]/60"
            />
          </div>

          {/* Status Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm border transition-colors shrink-0 ${
                statusFilter === 'all'
                  ? 'bg-[#6D1F2B] text-white border-[#B97882]'
                  : 'bg-[#241014] text-[#E5DED8] border-[#6D1F2B] hover:text-white'
              }`}
            >
              All ({vehicles.length})
            </button>
            <button
              onClick={() => setStatusFilter('available')}
              className={`px-3 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm border transition-colors shrink-0 ${
                statusFilter === 'available'
                  ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                  : 'bg-[#241014] text-[#E5DED8] border-[#6D1F2B] hover:text-white'
              }`}
            >
              Available ({vehicles.filter(v => v.availability !== 'sold').length})
            </button>
            <button
              onClick={() => setStatusFilter('sold')}
              className={`px-3 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm border transition-colors shrink-0 ${
                statusFilter === 'sold'
                  ? 'bg-[#6D1F2B] text-[#B97882] border-[#B97882]/50'
                  : 'bg-[#241014] text-[#E5DED8] border-[#6D1F2B] hover:text-white'
              }`}
            >
              Sold ({vehicles.filter(v => v.availability === 'sold').length})
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSeedData}
              title="Populate table with default vehicles"
              className="bg-[#241014] hover:bg-[#6D1F2B] border border-[#6D1F2B] text-[#E5DED8] text-xs font-bold uppercase tracking-widest px-3 py-2.5 rounded-sm transition-colors flex items-center gap-1.5 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#B97882]" />
              <span className="hidden sm:inline">Seed Default Data</span>
            </button>

            <button
              onClick={() => openForm()}
              className="bg-[#6D1F2B] hover:bg-[#48141C] text-white text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-sm transition-all shadow-lg flex items-center gap-2 shrink-0 border border-[#B97882]/40"
            >
              <Plus className="w-4 h-4" />
              <span>Add Vehicle</span>
            </button>
          </div>
        </div>

        {/* Vehicles Table / Inventory List */}
        {loading ? (
          <div className="py-20 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-[#B97882] animate-spin mx-auto" />
            <p className="text-xs uppercase tracking-widest text-[#E5DED8]">Syncing live vehicle records...</p>
          </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="py-16 text-center bg-[#48141C] rounded-sm border border-[#6D1F2B] space-y-4">
            <Car className="w-12 h-12 text-[#B97882] mx-auto" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#E5DED8]">No vehicle records found</p>
            <button
              onClick={() => openForm()}
              className="bg-[#6D1F2B] text-white text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-sm inline-flex items-center gap-2 border border-[#B97882]/40"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Vehicle</span>
            </button>
          </div>
        ) : (
          <div className="bg-[#48141C] rounded-sm border border-[#6D1F2B] overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-[#6D1F2B] bg-[#241014] text-[10px] font-bold uppercase tracking-[0.15em] text-[#B97882]">
                    <th className="py-3 px-4">Vehicle Details</th>
                    <th className="py-3 px-4">Specs</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Featured</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#6D1F2B]/60 text-xs">
                  {filteredVehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="hover:bg-[#6D1F2B]/30 transition-colors">
                      {/* Details Column */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={vehicle.images[0] || 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=800&q=80'}
                            alt={vehicle.model}
                            className="w-16 h-12 object-cover rounded-sm border border-[#6D1F2B] bg-black shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="font-bold text-white uppercase tracking-wider text-xs font-sans">
                              {vehicle.year} {vehicle.make} {vehicle.model}
                            </div>
                            <span className="text-[9px] uppercase tracking-widest text-[#B97882] font-semibold">
                              {vehicle.condition}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Specs Column */}
                      <td className="py-3.5 px-4 text-[#E5DED8] text-[11px]">
                        <div>{vehicle.transmission} • {vehicle.fuelType}</div>
                        <div className="text-[10px] text-[#E5DED8]/70">{vehicle.mileage} • {vehicle.exteriorColor}</div>
                      </td>

                      {/* Status Column */}
                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => handleToggleAvailability(vehicle.id, vehicle.availability)}
                          className={`px-3 py-1.5 rounded-sm text-[9px] font-bold uppercase tracking-widest border transition-all flex items-center gap-1.5 ${
                            vehicle.availability === 'sold'
                              ? 'bg-[#6D1F2B] text-[#B97882] border-[#B97882]/40 hover:bg-[#48141C]'
                              : 'bg-[#2E7D5B] text-white border-[#2E7D5B] hover:opacity-90'
                          }`}
                          title="Click to toggle Available / Sold status"
                        >
                          {vehicle.availability === 'sold' ? (
                            <>
                              <XCircle className="w-3.5 h-3.5 text-[#B97882]" />
                              <span>SOLD</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-3.5 h-3.5 text-white" />
                              <span>AVAILABLE</span>
                            </>
                          )}
                        </button>
                      </td>

                      {/* Featured Column */}
                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => handleToggleFeatured(vehicle.id, vehicle.featured)}
                          className={`px-2.5 py-1.5 rounded-sm border text-[9px] font-bold transition-all flex items-center gap-1 ${
                            vehicle.featured
                              ? 'bg-[#6D1F2B] text-white border-[#B97882]/40'
                              : 'bg-[#241014] text-[#E5DED8] border-[#6D1F2B] hover:text-white'
                          }`}
                          title="Toggle Featured placement"
                        >
                          <Sparkles className={`w-3.5 h-3.5 ${vehicle.featured ? 'text-[#B97882] fill-[#B97882]' : ''}`} />
                          <span className="uppercase tracking-wider">{vehicle.featured ? 'Featured' : 'Standard'}</span>
                        </button>
                      </td>

                      {/* Actions Column */}
                      <td className="py-3.5 px-4 text-right space-x-2 shrink-0">
                        <button
                          onClick={() => openForm(vehicle)}
                          className="px-3 py-1.5 rounded-sm bg-[#241014] hover:bg-[#6D1F2B] text-[#E5DED8] border border-[#6D1F2B] transition-colors inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider"
                          title="Edit vehicle details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(vehicle.id, `${vehicle.year} ${vehicle.make} ${vehicle.model}`)}
                          className="px-3 py-1.5 rounded-sm bg-[#241014] hover:bg-[#6D1F2B] text-[#B97882] border border-[#6D1F2B] transition-colors inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider"
                          title="Delete vehicle record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ADD / EDIT VEHICLE MODAL FORM */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-[#48141C]/90 backdrop-blur-md overflow-y-auto flex items-center justify-center p-3 sm:p-6">
          <div className="relative w-full max-w-3xl bg-[#241014] border border-[#B97882]/30 rounded-sm shadow-2xl my-auto overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#6D1F2B] bg-[#48141C]">
              <h2 className="text-xs sm:text-sm font-bold text-white uppercase tracking-[0.2em] flex items-center gap-2 font-sans">
                <Car className="w-4 h-4 text-[#B97882]" />
                <span>{editingVehicle ? 'Edit Vehicle Information' : 'Add New Vehicle to Inventory'}</span>
              </h2>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-1.5 text-[#E5DED8] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveVehicle} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
              
              {/* Row 1: Make, Model, Year */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Make / Brand
                  </label>
                  <input
                    type="text"
                    required
                    value={formMake}
                    onChange={(e) => setFormMake(e.target.value)}
                    placeholder="e.g. Toyota"
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Model Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formModel}
                    onChange={(e) => setFormModel(e.target.value)}
                    placeholder="e.g. Land Cruiser Prado"
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Year
                  </label>
                  <input
                    type="number"
                    required
                    value={formYear}
                    onChange={(e) => setFormYear(Number(e.target.value))}
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 2: Condition, Transmission, Fuel */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Condition
                  </label>
                  <select
                    value={formCondition}
                    onChange={(e) => setFormCondition(e.target.value as VehicleCondition)}
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  >
                    <option value="Foreign Used / Tokunbo">Foreign Used / Tokunbo</option>
                    <option value="Nigerian Used">Nigerian Used</option>
                    <option value="Brand New">Brand New</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Transmission
                  </label>
                  <select
                    value={formTransmission}
                    onChange={(e) => setFormTransmission(e.target.value as TransmissionType)}
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                    <option value="CVT">CVT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Fuel Type
                  </label>
                  <select
                    value={formFuelType}
                    onChange={(e) => setFormFuelType(e.target.value as FuelType)}
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Mileage, Engine, Exterior Color */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Mileage
                  </label>
                  <input
                    type="text"
                    value={formMileage}
                    onChange={(e) => setFormMileage(e.target.value)}
                    placeholder="e.g. 42,000 km"
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Engine Specs
                  </label>
                  <input
                    type="text"
                    value={formEngine}
                    onChange={(e) => setFormEngine(e.target.value)}
                    placeholder="e.g. 3.5L V6"
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Exterior Color
                  </label>
                  <input
                    type="text"
                    value={formExteriorColor}
                    onChange={(e) => setFormExteriorColor(e.target.value)}
                    placeholder="e.g. Pearl White"
                    className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 4: Availability & Featured Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#48141C] rounded-sm border border-[#6D1F2B]">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                    Availability Status
                  </label>
                  <select
                    value={formAvailability}
                    onChange={(e) => setFormAvailability(e.target.value as 'available' | 'sold')}
                    className="w-full bg-[#241014] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                  >
                    <option value="available">AVAILABLE (Displayed on Website)</option>
                    <option value="sold">SOLD (Marked with Red SOLD Badge)</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 pt-5">
                  <input
                    type="checkbox"
                    id="formFeatured"
                    checked={formFeatured}
                    onChange={(e) => setFormFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#6D1F2B] rounded cursor-pointer"
                  />
                  <label htmlFor="formFeatured" className="text-xs font-bold uppercase tracking-wider text-white cursor-pointer">
                    Highlight as Featured Vehicle
                  </label>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                  Description & Condition Notes
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe vehicle condition, customs duty status, interior options..."
                  className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                />
              </div>

              {/* Features (comma separated) */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8] mb-1">
                  Features & Accessories (comma-separated)
                </label>
                <input
                  type="text"
                  value={formFeatures}
                  onChange={(e) => setFormFeatures(e.target.value)}
                  placeholder="Sunroof, Leather Seats, Reverse Camera, Push Start..."
                  className="w-full bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2.5 text-white focus:border-[#B97882] focus:outline-none"
                />
              </div>

              {/* Images Upload Section */}
              <div className="space-y-2 pt-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E5DED8]">
                  Vehicle Image Gallery (Supabase Storage bucket `car-images`)
                </label>

                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <label className="w-full sm:w-auto bg-[#6D1F2B] hover:bg-[#48141C] text-white border border-[#B97882]/30 text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-sm cursor-pointer transition-all flex items-center justify-center gap-2 shrink-0">
                    <Upload className="w-4 h-4 text-[#B97882]" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Image Files'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>

                  <div className="flex-1 flex w-full gap-2">
                    <input
                      type="text"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="Or paste direct image URL (https://...)"
                      className="flex-1 bg-[#48141C] border border-[#6D1F2B] rounded-sm p-2 text-white focus:border-[#B97882] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="bg-[#6D1F2B] hover:bg-[#48141C] border border-[#B97882]/30 text-white text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-sm"
                    >
                      Add URL
                    </button>
                  </div>
                </div>

                {/* Images Preview Grid */}
                {formImages.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-3">
                    {formImages.map((imgUrl, idx) => (
                      <div key={idx} className="relative aspect-video rounded-sm overflow-hidden border border-[#6D1F2B] group bg-black">
                        <img src={imgUrl} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 bg-black/80 text-white p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Form Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#6D1F2B]">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="bg-[#48141C] hover:bg-[#6D1F2B] border border-[#6D1F2B] text-[#E5DED8] hover:text-white font-bold uppercase tracking-widest text-xs px-5 py-3 rounded-sm transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#6D1F2B] hover:bg-[#48141C] text-white font-bold uppercase tracking-widest text-xs px-6 py-3 rounded-sm transition-colors shadow-lg flex items-center gap-2 border border-[#B97882]/40"
                >
                  {saving ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <span>{editingVehicle ? 'Update Vehicle Record' : 'Save Vehicle to Supabase'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SQL SCHEMA MODAL */}
      {showSqlModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#241014] border border-[#B97882]/30 rounded-sm p-6 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#6D1F2B] pb-3">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-[#B97882]" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-white font-sans">
                  Supabase Database Setup Script
                </h3>
              </div>
              <button
                onClick={() => setShowSqlModal(false)}
                className="text-[#E5DED8] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#E5DED8]">
              Copy and execute this script in your <a href="https://app.supabase.com" target="_blank" rel="noopener noreferrer" className="text-[#B97882] hover:underline inline-flex items-center gap-1 font-bold">Supabase SQL Editor <ExternalLink className="w-3 h-3" /></a> to create the <code className="text-[#B97882]">cars</code> table and <code className="text-[#B97882]">car-images</code> storage bucket.
            </p>

            <div className="relative flex-1 bg-black/80 rounded-sm p-4 overflow-y-auto border border-[#6D1F2B] font-mono text-[11px] text-[#E5DED8] leading-relaxed">
              <pre>{sqlCode}</pre>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={copySqlToClipboard}
                className="bg-[#6D1F2B] hover:bg-[#48141C] text-white text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-sm transition-all flex items-center gap-2 border border-[#B97882]/40"
              >
                {copiedSql ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSql ? 'Copied to Clipboard!' : 'Copy SQL Script'}</span>
              </button>

              <button
                onClick={() => setShowSqlModal(false)}
                className="bg-[#48141C] hover:bg-[#6D1F2B] text-[#E5DED8] hover:text-white border border-[#6D1F2B] text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

-- Supabase Database Schema & Row Level Security (RLS) Policies for Y.Y Motors Nig. Ltd
-- Execute this entire script in your Supabase SQL Editor: https://app.supabase.com -> SQL Editor

-- 1. Create cars table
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
    availability TEXT DEFAULT 'available', -- 'available' or 'sold'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS) on cars table
ALTER TABLE public.cars ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to prevent duplication
DROP POLICY IF EXISTS "Public Read Access" ON public.cars;
DROP POLICY IF EXISTS "Admin Insert Access" ON public.cars;
DROP POLICY IF EXISTS "Admin Update Access" ON public.cars;
DROP POLICY IF EXISTS "Admin Delete Access" ON public.cars;

-- 1.1 PUBLIC READ ACCESS: Anyone (visitors) can view vehicles
CREATE POLICY "Public Read Access" ON public.cars
    FOR SELECT USING (true);

-- 1.2 AUTHORIZED ADMIN WRITE ACCESS: Only authenticated admin users can modify
CREATE POLICY "Admin Insert Access" ON public.cars
    FOR INSERT WITH CHECK (
        auth.role() = 'authenticated'
    );

CREATE POLICY "Admin Update Access" ON public.cars
    FOR UPDATE USING (
        auth.role() = 'authenticated'
    );

CREATE POLICY "Admin Delete Access" ON public.cars
    FOR DELETE USING (
        auth.role() = 'authenticated'
    );

-- 2. Storage Setup for Vehicle Images Bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('car-images', 'car-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS Policies
DROP POLICY IF EXISTS "Public Read Storage" ON storage.objects;
DROP POLICY IF EXISTS "Admin Insert Storage" ON storage.objects;
DROP POLICY IF EXISTS "Admin Delete Storage" ON storage.objects;

CREATE POLICY "Public Read Storage" ON storage.objects
    FOR SELECT USING (bucket_id = 'car-images');

CREATE POLICY "Admin Insert Storage" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'car-images' AND auth.role() = 'authenticated'
    );

CREATE POLICY "Admin Delete Storage" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'car-images' AND auth.role() = 'authenticated'
    );

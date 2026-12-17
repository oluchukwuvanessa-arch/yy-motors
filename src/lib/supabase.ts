import { createClient } from '@supabase/supabase-js';

const env = (import.meta as any).env || {};
const rawSupabaseUrl = env.VITE_SUPABASE_URL || '';
const rawSupabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || '';

const isValidHttpUrl = (urlString: string): boolean => {
  if (!urlString || typeof urlString !== 'string') return false;
  try {
    const parsed = new URL(urlString);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const isSupabaseConfigured = (): boolean => {
  if (!isValidHttpUrl(rawSupabaseUrl)) return false;
  if (!rawSupabaseAnonKey || typeof rawSupabaseAnonKey !== 'string' || rawSupabaseAnonKey.trim() === '') return false;
  if (rawSupabaseUrl.includes('your-supabase-project') || rawSupabaseUrl.includes('placeholder.supabase.co')) return false;
  return true;
};

// Fallback dummy URL so createClient doesn't throw a runtime error on load if env is missing or invalid
const validUrl = isSupabaseConfigured() ? rawSupabaseUrl : 'https://placeholder-project.supabase.co';
const validKey = isSupabaseConfigured() ? rawSupabaseAnonKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.s6_placeholder';

export const supabase = createClient(validUrl, validKey);


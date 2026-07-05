import { createClient } from '@supabase/supabase-js';

// Safe environment variable retriever for both Vite (Frontend) and Node (Backend Vercel)
const getEnvVar = (key: string) => {
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key];
  }
  if (typeof process !== 'undefined' && process.env && process.env[`VITE_${key}`]) {
    return process.env[`VITE_${key}`];
  }
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[`VITE_${key}`]) {
    return import.meta.env[`VITE_${key}`];
  }
  return '';
};

const supabaseUrl = getEnvVar('SUPABASE_URL');
const supabaseKey = getEnvVar('SUPABASE_ANON_KEY');

// Return null if not configured so the app doesn't crash locally
export const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

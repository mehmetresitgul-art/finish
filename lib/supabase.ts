import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.');
  throw new Error('Supabase configuration is missing. Please check your environment variables.');
}

if (supabaseUrl === 'your_supabase_project_url_here' || supabaseAnonKey === 'your_supabase_anon_key_here') {
  console.error('Please replace the placeholder values in your .env file with actual Supabase credentials.');
  throw new Error('Please configure your Supabase credentials in the .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Profile {
  id: string;
  name: string;
  bio?: string;
  location?: string;
  avatar_url?: string;
  phone?: string;
  website?: string;
  rating: number;
  completed_exchanges: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  name: string;
  category: string;
  description?: string;
  level: number;
  is_offered: boolean;
  is_wanted: boolean;
  created_at: string;
}

export interface Exchange {
  id: string;
  requester_id: string;
  provider_id: string;
  offered_skill_id: string;
  wanted_skill_id: string;
  status: 'pending' | 'accepted' | 'rejected' | 'in_progress' | 'completed' | 'cancelled';
  message?: string;
  duration?: string;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  exchange_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  comment?: string;
  created_at: string;
}
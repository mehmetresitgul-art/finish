import { supabase } from '../lib/supabase';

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

export interface UpdateProfileData {
  name?: string;
  bio?: string;
  location?: string;
  avatar_url?: string;
  phone?: string;
  website?: string;
}

export const profileService = {
  async getProfile(userId?: string): Promise<Profile | null> {
    const { data: { user } } = await supabase.auth.getUser();
    const targetUserId = userId || user?.id;

    if (!targetUserId) {
      throw new Error('User ID is required');
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', targetUserId)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data;
  },

  async getCurrentUserProfile(): Promise<Profile | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return null;
    }

    return this.getProfile(user.id);
  },

  async updateProfile(data: UpdateProfileData): Promise<Profile | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .update(data)
      .eq('id', user.id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return profile;
  },

  async createProfile(name: string): Promise<Profile | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .insert({
        id: user.id,
        name: name,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return profile;
  },

  async getAllProfiles(): Promise<Profile[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data || [];
  },

  async searchProfiles(searchTerm: string): Promise<Profile[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .or(`name.ilike.%${searchTerm}%,bio.ilike.%${searchTerm}%,location.ilike.%${searchTerm}%`)
      .order('rating', { ascending: false });

    if (error) {
      throw error;
    }

    return data || [];
  },

  async uploadAvatar(file: File): Promise<string | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}-${Math.random()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    return data.publicUrl;
  },
};

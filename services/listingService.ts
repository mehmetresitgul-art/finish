import { supabase } from '../lib/supabase';

export interface Listing {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  price?: number;
  location?: string;
  images?: string[];
  status: 'active' | 'inactive' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface ListingWithProfile extends Listing {
  profiles?: {
    id: string;
    name: string;
    avatar_url?: string;
    rating?: number;
  };
}

export interface CreateListingData {
  title: string;
  description: string;
  category: string;
  price?: number;
  location?: string;
  images?: string[];
  status?: 'active' | 'inactive';
}

export interface UpdateListingData extends Partial<CreateListingData> {
  id: string;
}

export interface ListingFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  location?: string;
  search?: string;
  userId?: string;
  status?: string;
}

export const listingService = {
  async createListing(data: CreateListingData): Promise<Listing | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data: listing, error } = await supabase
      .from('listings')
      .insert({
        user_id: user.id,
        title: data.title,
        description: data.description,
        category: data.category,
        price: data.price || 0,
        location: data.location,
        images: data.images || [],
        status: data.status || 'active',
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return listing;
  },

  async updateListing(data: UpdateListingData): Promise<Listing | null> {
    const { id, ...updateData } = data;

    const { data: listing, error } = await supabase
      .from('listings')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return listing;
  },

  async deleteListing(listingId: string): Promise<void> {
    const { error } = await supabase
      .from('listings')
      .delete()
      .eq('id', listingId);

    if (error) {
      throw error;
    }
  },

  async archiveListing(listingId: string): Promise<void> {
    const { error } = await supabase
      .from('listings')
      .update({ status: 'archived' })
      .eq('id', listingId);

    if (error) {
      throw error;
    }
  },

  async getListingById(listingId: string): Promise<ListingWithProfile | null> {
    const { data, error } = await supabase
      .from('listings')
      .select(`
        *,
        profiles (
          id,
          name,
          avatar_url,
          rating
        )
      `)
      .eq('id', listingId)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data;
  },

  async getListings(filters?: ListingFilters): Promise<ListingWithProfile[]> {
    let query = supabase
      .from('listings')
      .select(`
        *,
        profiles (
          id,
          name,
          avatar_url,
          rating
        )
      `)
      .order('created_at', { ascending: false });

    if (filters?.category) {
      query = query.eq('category', filters.category);
    }

    if (filters?.minPrice !== undefined) {
      query = query.gte('price', filters.minPrice);
    }

    if (filters?.maxPrice !== undefined) {
      query = query.lte('price', filters.maxPrice);
    }

    if (filters?.location) {
      query = query.ilike('location', `%${filters.location}%`);
    }

    if (filters?.search) {
      query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }

    if (filters?.userId) {
      query = query.eq('user_id', filters.userId);
    }

    if (filters?.status) {
      query = query.eq('status', filters.status);
    } else {
      query = query.eq('status', 'active');
    }

    const { data, error } = await query;

    if (error) {
      throw error;
    }

    return data || [];
  },

  async getUserListings(userId?: string): Promise<ListingWithProfile[]> {
    const { data: { user } } = await supabase.auth.getUser();
    const targetUserId = userId || user?.id;

    if (!targetUserId) {
      throw new Error('User ID is required');
    }

    const { data, error } = await supabase
      .from('listings')
      .select(`
        *,
        profiles (
          id,
          name,
          avatar_url,
          rating
        )
      `)
      .eq('user_id', targetUserId)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data || [];
  },
};

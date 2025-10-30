import { supabase } from '../lib/supabase';
import { ListingWithProfile } from './listingService';

export interface Favorite {
  id: string;
  user_id: string;
  listing_id: string;
  created_at: string;
}

export interface FavoriteWithListing extends Favorite {
  listing?: ListingWithProfile;
}

export const favoriteService = {
  async addFavorite(listingId: string): Promise<Favorite | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data: favorite, error } = await supabase
      .from('favorites')
      .insert({
        user_id: user.id,
        listing_id: listingId,
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        throw new Error('Listing is already in favorites');
      }
      throw error;
    }

    return favorite;
  },

  async removeFavorite(listingId: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('listing_id', listingId);

    if (error) {
      throw error;
    }
  },

  async toggleFavorite(listingId: string): Promise<boolean> {
    const isFavorite = await this.isFavorite(listingId);

    if (isFavorite) {
      await this.removeFavorite(listingId);
      return false;
    } else {
      await this.addFavorite(listingId);
      return true;
    }
  },

  async isFavorite(listingId: string): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return false;
    }

    const { data, error } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('listing_id', listingId)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return !!data;
  },

  async getFavorites(): Promise<FavoriteWithListing[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data, error } = await supabase
      .from('favorites')
      .select(`
        *,
        listing:listings (
          *,
          profiles (
            id,
            name,
            avatar_url,
            rating
          )
        )
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data || [];
  },

  async getFavoriteIds(): Promise<string[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return [];
    }

    const { data, error } = await supabase
      .from('favorites')
      .select('listing_id')
      .eq('user_id', user.id);

    if (error) {
      throw error;
    }

    return data?.map((fav) => fav.listing_id) || [];
  },

  async getFavoriteCount(listingId: string): Promise<number> {
    const { count, error } = await supabase
      .from('favorites')
      .select('*', { count: 'exact', head: true })
      .eq('listing_id', listingId);

    if (error) {
      throw error;
    }

    return count || 0;
  },
};

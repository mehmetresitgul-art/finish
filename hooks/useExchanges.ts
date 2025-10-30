import { useState, useEffect } from 'react';
import { supabase, Exchange } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export const useExchanges = () => {
  const { user } = useAuth();
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchExchanges();
      
      // Subscribe to real-time changes
      const subscription = supabase
        .channel('exchanges_changes')
        .on('postgres_changes', 
          { event: '*', schema: 'public', table: 'exchanges' },
          (payload) => {
            if (payload.eventType === 'INSERT') {
              setExchanges(prev => [...prev, payload.new as Exchange]);
            } else if (payload.eventType === 'UPDATE') {
              setExchanges(prev => prev.map(exchange => 
                exchange.id === payload.new.id ? payload.new as Exchange : exchange
              ));
            } else if (payload.eventType === 'DELETE') {
              setExchanges(prev => prev.filter(exchange => exchange.id !== payload.old.id));
            }
          }
        )
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    }
  }, [user]);

  const fetchExchanges = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('exchanges')
        .select(`
          *,
          requester:profiles!exchanges_requester_id_fkey(name, avatar_url),
          provider:profiles!exchanges_provider_id_fkey(name, avatar_url),
          offered_skill:skills!exchanges_offered_skill_id_fkey(name, category),
          wanted_skill:skills!exchanges_wanted_skill_id_fkey(name, category)
        `)
        .or(`requester_id.eq.${user.id},provider_id.eq.${user.id}`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setExchanges(data || []);
    } catch (error) {
      console.error('Error fetching exchanges:', error);
    } finally {
      setLoading(false);
    }
  };

  const createExchange = async (exchange: Omit<Exchange, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('exchanges')
        .insert([exchange])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating exchange:', error);
      throw error;
    }
  };

  const updateExchange = async (id: string, updates: Partial<Exchange>) => {
    try {
      const { data, error } = await supabase
        .from('exchanges')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating exchange:', error);
      throw error;
    }
  };

  return {
    exchanges,
    loading,
    createExchange,
    updateExchange,
    refetch: fetchExchanges
  };
};
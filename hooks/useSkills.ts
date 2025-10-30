import { useState, useEffect } from 'react';
import { supabase, Skill } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export const useSkills = () => {
  const { user } = useAuth();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchSkills();
      
      // Subscribe to real-time changes
      const subscription = supabase
        .channel('skills_changes')
        .on('postgres_changes', 
          { event: '*', schema: 'public', table: 'skills' },
          (payload) => {
            if (payload.eventType === 'INSERT') {
              setSkills(prev => [...prev, payload.new as Skill]);
            } else if (payload.eventType === 'UPDATE') {
              setSkills(prev => prev.map(skill => 
                skill.id === payload.new.id ? payload.new as Skill : skill
              ));
            } else if (payload.eventType === 'DELETE') {
              setSkills(prev => prev.filter(skill => skill.id !== payload.old.id));
            }
          }
        )
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    }
  }, [user]);

  const fetchSkills = async () => {
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSkills(data || []);
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const addSkill = async (skill: Omit<Skill, 'id' | 'created_at'>) => {
    try {
      const { data, error } = await supabase
        .from('skills')
        .insert([skill])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error adding skill:', error);
      throw error;
    }
  };

  const updateSkill = async (id: string, updates: Partial<Skill>) => {
    try {
      const { data, error } = await supabase
        .from('skills')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating skill:', error);
      throw error;
    }
  };

  const deleteSkill = async (id: string) => {
    try {
      const { error } = await supabase
        .from('skills')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting skill:', error);
      throw error;
    }
  };

  return {
    skills,
    loading,
    addSkill,
    updateSkill,
    deleteSkill,
    refetch: fetchSkills
  };
};
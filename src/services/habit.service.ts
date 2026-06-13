import { supabase } from './supabase/client';

export const habitService = {
  async getHabits(userId: string) {
    const { data, error } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true);
    
    if (error) throw error;
    return data;
  },

  async getDailyLogs(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const { data, error } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('logged_at', `${date}T00:00:00`)
      .lte('logged_at', `${date}T23:59:59`);
    
    if (error) throw error;
    return data;
  },

  async toggleHabit(userId: string, habitId: string, status: 'completed' | 'skipped') {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if log already exists
    const { data: existing } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('habit_id', habitId)
      .eq('user_id', userId)
      .gte('logged_at', `${today}T00:00:00`)
      .lte('logged_at', `${today}T23:59:59`)
      .single();

    if (existing) {
      if (existing.status === status) {
        // Delete if same status (toggle off)
        const { error } = await supabase.from('habit_logs').delete().eq('id', existing.id);
        if (error) throw error;
        return null;
      } else {
        // Update if different status
        const { data, error } = await supabase
          .from('habit_logs')
          .update({ status })
          .eq('id', existing.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      // Create new log
      const { data, error } = await supabase
        .from('habit_logs')
        .insert([{
          habit_id: habitId,
          user_id: userId,
          status,
          logged_at: new Date().toISOString()
        }])
        .select()
        .single();
      if (error) throw error;
      return data;
    }
  }
};

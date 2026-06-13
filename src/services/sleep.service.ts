import { supabase } from './supabase/client';

export const sleepService = {
  async getLatestLog(userId: string) {
    const { data, error } = await supabase
      .from('sleep_logs')
      .select('*')
      .eq('user_id', userId)
      .order('sleep_end', { ascending: false })
      .limit(1)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async addLog(userId: string, startTime: string, endTime: string) {
    const start = new Date(startTime);
    const end = new Date(endTime);
    const durationMinutes = Math.floor((end.getTime() - start.getTime()) / (1000 * 60));

    const { data, error } = await supabase
      .from('sleep_logs')
      .insert([{
        user_id: userId,
        sleep_start: startTime,
        sleep_end: endTime,
        duration_minutes: durationMinutes
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

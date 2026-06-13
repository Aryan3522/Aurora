import { supabase } from './supabase/client';

export const hydrationService = {
  async getDailyLogs(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const { data, error } = await supabase
      .from('hydration_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('logged_at', `${date}T00:00:00`)
      .lte('logged_at', `${date}T23:59:59`);
    
    if (error) throw error;
    return data;
  },

  async addLog(userId: string, amountMl: number) {
    const { data, error } = await supabase
      .from('hydration_logs')
      .insert([{
        user_id: userId,
        amount_ml: amountMl,
        logged_at: new Date().toISOString()
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getDailyTotal(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const logs = await this.getDailyLogs(userId, date);
    return logs.reduce((sum, log) => sum + log.amount_ml, 0);
  }
};

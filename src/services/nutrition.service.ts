import { supabase } from './supabase/client';

export const nutritionService = {
  async getDailyLogs(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const { data, error } = await supabase
      .from('nutrition_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('logged_at', `${date}T00:00:00`)
      .lte('logged_at', `${date}T23:59:59`);
    
    if (error) throw error;
    return data;
  },

  async addLog(userId: string, log: any) {
    const { data, error } = await supabase
      .from('nutrition_logs')
      .insert([{
        user_id: userId,
        ...log,
        logged_at: new Date().toISOString()
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getDailyTotals(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const logs = await this.getDailyLogs(userId, date);
    return logs.reduce((acc, log) => ({
      calories: acc.calories + (log.calories || 0),
      protein: acc.protein + (log.protein || 0),
      carbs: acc.carbs + (log.carbohydrates || 0),
      fat: acc.fat + (log.fat || 0),
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  }
};

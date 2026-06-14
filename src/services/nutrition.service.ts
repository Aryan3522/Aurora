import { useUserStore } from '../store/use-user-store';

export const nutritionService = {
  async getDailyLogs(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const logs = useUserStore.getState().nutritionLogs || [];
    return logs.filter(log => log.logged_at.startsWith(date));
  },

  async getDailyTotals(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const dailyLogs = await this.getDailyLogs(userId, date);
    
    return dailyLogs.reduce((acc, log) => ({
      calories: acc.calories + (log.calories || 0),
      protein: acc.protein + (log.protein || 0),
      carbs: acc.carbs + (log.carbohydrates || 0),
      fat: acc.fat + (log.fat || 0),
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  },

  async addLog(userId: string, meal: any) {
    console.log('Nutrition Service: Adding meal', meal.meal_name);
    useUserStore.getState().addLog('nutrition', meal);
    return { success: true };
  },

  async deleteLog(logId: string) {
    useUserStore.getState().deleteLog('nutrition', logId);
    return { success: true };
  }
};

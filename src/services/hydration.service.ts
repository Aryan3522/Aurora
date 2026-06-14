import { useUserStore } from '../store/use-user-store';

export const hydrationService = {
  async getDailyLogs(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const logs = useUserStore.getState().hydrationLogs || [];
    return logs.filter(log => log.logged_at.startsWith(date));
  },

  async addLog(userId: string, amount: number) {
    console.log('Hydration Service: Adding', amount, 'ml');
    useUserStore.getState().addLog('hydration', { amount_ml: amount });
    return { success: true };
  },

  async deleteLog(logId: string) {
    useUserStore.getState().deleteLog('hydration', logId);
    return { success: true };
  },

  async getDailyTotal(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const logs = await this.getDailyLogs(userId, date);
    return logs.reduce((sum, log) => sum + (log.amount_ml || 0), 0);
  }
};

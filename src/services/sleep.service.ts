import { useUserStore } from '../store/use-user-store';

export const sleepService = {
  async getLatestLog(userId: string) {
    const logs = useUserStore.getState().sleepLogs || [];
    if (logs.length === 0) return null;
    return [...logs].sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime())[0];
  },

  async getAllLogs(userId: string) {
    const logs = useUserStore.getState().sleepLogs || [];
    return [...logs].sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime());
  },

  async addLog(userId: string, startTime: string, endTime: string) {
    console.log('Sleep Service: Adding log from', startTime, 'to', endTime);
    const start = new Date(startTime);
    const end = new Date(endTime);
    const durationMinutes = Math.round((end.getTime() - start.getTime()) / (1000 * 60));
    
    useUserStore.getState().addLog('sleep', {
      sleep_start: startTime,
      sleep_end: endTime,
      duration_minutes: durationMinutes
    });
    
    return { success: true };
  },

  async deleteLog(logId: string) {
    useUserStore.getState().deleteLog('sleep', logId);
    return { success: true };
  }
};

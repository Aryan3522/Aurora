import { useUserStore } from '../store/use-user-store';

export const habitService = {
  async getHabits(userId: string) {
    return useUserStore.getState().habits || [];
  },

  async getDailyLogs(userId: string, date: string = new Date().toISOString().split('T')[0]) {
    const logs = useUserStore.getState().habitLogs || [];
    return logs.filter(log => log.logged_at.startsWith(date));
  },

  async addHabit(userId: string, title: string, description: string) {
    console.log('Habit Service: Adding habit', title);
    useUserStore.getState().addHabit({ title, description });
    return { success: true };
  },

  async toggleHabit(userId: string, habitId: string, status: string) {
    console.log('Habit Service: Toggling habit', habitId, 'to', status);
    useUserStore.getState().toggleHabitLocal(habitId, status);
    return { success: true };
  },

  async deleteHabit(habitId: string) {
    useUserStore.getState().deleteHabit(habitId);
    return { success: true };
  },

  async deleteLog(logId: string) {
    useUserStore.getState().deleteLog('habit', logId);
    return { success: true };
  }
};

import { hydrationService } from './hydration.service';
import { sleepService } from './sleep.service';
import { habitService } from './habit.service';

export const insightService = {
  async getDailyInsight(userId: string): Promise<string> {
    try {
      const [hydration, sleep, habitLogs] = await Promise.all([
        hydrationService.getDailyTotal(userId),
        sleepService.getLatestLog(userId),
        habitService.getDailyLogs(userId)
      ]);

      const hydrationGoal = 2500;
      const sleepGoalMinutes = 8 * 60;
      
      // Insight logic
      if (hydration < hydrationGoal * 0.5) {
        return "You're a bit behind on hydration. Drinking 500ml now would give you a great energy boost!";
      }

      if (sleep && sleep.duration_minutes < sleepGoalMinutes * 0.8) {
        return "You slept less than 7 hours last night. Try to prioritize an early bedtime today for better recovery.";
      }

      const completedToday = habitLogs.filter(l => l.status === 'completed').length;
      if (completedToday === 0 && habitLogs.length > 0) {
        return "You haven't checked off any habits yet today. Starting with a small win can change your whole day's momentum.";
      }

      if (hydration >= hydrationGoal) {
        return "Amazing work! You've hit your hydration goal for today. Your body is well-fueled for peak performance.";
      }

      return "You're doing great! Consistency is the key to lasting change. What's one small healthy choice you can make next?";
    } catch (error) {
      console.error('Failed to generate insight:', error);
      return "Every step counts. Keep moving towards your health goals today!";
    }
  }
};

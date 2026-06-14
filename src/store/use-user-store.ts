import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserState {
  profile: any | null;
  isLoading: boolean;
  onboardingSkippedAt: number | null;
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  
  // Local Data Arrays
  hydrationLogs: any[];
  sleepLogs: any[];
  habits: any[];
  habitLogs: any[];
  nutritionLogs: any[];
  goals: any[];
  preferences: any | null;

  // Actions
  setProfile: (profile: any) => void;
  setLoading: (loading: boolean) => void;
  setOnboardingSkippedAt: (timestamp: number | null) => void;
  
  // Data Management Actions
  addLog: (type: 'hydration' | 'sleep' | 'habit' | 'nutrition', data: any) => void;
  deleteLog: (type: 'hydration' | 'sleep' | 'habit' | 'nutrition', id: string) => void;
  saveGoals: (goals: string[]) => void;
  savePreferences: (prefs: any) => void;
  addHabit: (habit: any) => void;
  deleteHabit: (id: string) => void;
  toggleHabitLocal: (habitId: string, status: string) => void;
  
  clearLogs: () => void;
  clearAllData: () => void;
  clearProfile: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      isLoading: false,
      onboardingSkippedAt: null,
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),
      
      hydrationLogs: [],
      sleepLogs: [],
      habits: [],
      habitLogs: [],
      nutritionLogs: [],
      goals: [],
      preferences: null,

      setProfile: (profile) => set({ profile }),
      setLoading: (loading) => set({ isLoading: loading }),
      setOnboardingSkippedAt: (timestamp) => set({ onboardingSkippedAt: timestamp }),
      
      addLog: (type, data) => set((state) => {
        const newEntry = { 
          ...data, 
          id: Math.random().toString(36).substr(2, 9), 
          logged_at: new Date().toISOString(),
          created_at: new Date().toISOString()
        };
        
        switch (type) {
          case 'hydration': return { hydrationLogs: [newEntry, ...state.hydrationLogs] };
          case 'sleep': return { sleepLogs: [newEntry, ...state.sleepLogs] };
          case 'nutrition': return { nutritionLogs: [newEntry, ...state.nutritionLogs] };
          case 'habit': return { habitLogs: [newEntry, ...state.habitLogs] };
          default: return state;
        }
      }),

      deleteLog: (type, id) => set((state) => {
        switch (type) {
          case 'hydration': return { hydrationLogs: state.hydrationLogs.filter(log => log.id !== id) };
          case 'sleep': return { sleepLogs: state.sleepLogs.filter(log => log.id !== id) };
          case 'nutrition': return { nutritionLogs: state.nutritionLogs.filter(log => log.id !== id) };
          case 'habit': return { habitLogs: state.habitLogs.filter(log => log.id !== id) };
          default: return state;
        }
      }),

      saveGoals: (goals) => set({ goals }),
      
      savePreferences: (preferences) => set({ preferences }),

      addHabit: (habit) => set((state) => ({
        habits: [{ 
          ...habit, 
          id: Math.random().toString(36).substr(2, 9),
          created_at: new Date().toISOString() 
        }, ...state.habits]
      })),

      deleteHabit: (id) => set((state) => ({
        habits: state.habits.filter(habit => habit.id !== id),
        habitLogs: state.habitLogs.filter(log => log.habit_id !== id)
      })),

      toggleHabitLocal: (habitId, status) => set((state) => {
  const newLog = {
    id: Math.random().toString(36).substr(2, 9),
    habit_id: habitId,
    status,
    logged_at: new Date().toISOString()
  };
  return { habitLogs: [newLog, ...state.habitLogs] };
}),

clearLogs: () => set({ 
  hydrationLogs: [], 
  sleepLogs: [], 
  habitLogs: [], 
  nutritionLogs: [] 
}),

clearAllData: () => set({ 
  hydrationLogs: [], 
  sleepLogs: [], 
  habits: [], 
  habitLogs: [], 
  nutritionLogs: [],
  goals: [],
  preferences: null
}),

clearProfile: () => set({ 
  profile: null, 
  onboardingSkippedAt: null, 
  hydrationLogs: [], 
  sleepLogs: [], 
  habits: [], 
  habitLogs: [], 
  nutritionLogs: [],
  goals: [],
  preferences: null
}),
}),
    {
      name: 'aurora-user-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

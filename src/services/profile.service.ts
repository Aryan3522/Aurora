import { useUserStore } from '../store/use-user-store';

export interface Profile {
  id: string;
  auth_user_id: string;
  name: string;
  age?: number;
  gender?: string;
  height_cm?: number;
  weight_kg?: number;
  activity_level: string;
  created_at: string;
}

export const profileService = {
  async getProfile(userId: string): Promise<Profile | null> {
    console.log('Local Service: Getting profile for', userId);
    return useUserStore.getState().profile;
  },

  async createProfile(profile: Omit<Profile, 'id' | 'created_at'>): Promise<Profile> {
    console.log('Local Service: Creating profile');
    const newProfile = {
      ...profile,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString()
    };
    useUserStore.getState().setProfile(newProfile);
    return newProfile;
  },

  async updateProfile(userId: string, updates: Partial<Profile>) {
    console.log('Local Service: Updating profile');
    const current = useUserStore.getState().profile;
    if (current) {
      useUserStore.getState().setProfile({ ...current, ...updates });
    }
  },

  async saveGoals(profileId: string, goals: string[]) {
    console.log('Local Service: Saving goals');
    useUserStore.getState().saveGoals(goals);
  },

  async savePreferences(profileId: string, preferences: any) {
    console.log('Local Service: Saving preferences');
    useUserStore.getState().savePreferences(preferences);
  }
};

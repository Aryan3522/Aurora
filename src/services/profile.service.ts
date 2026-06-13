import { supabase } from './supabase/client';

export interface Profile {
  id?: string;
  auth_user_id: string;
  name: string;
  age?: number;
  gender?: string;
  height_cm?: number;
  weight_kg?: number;
  activity_level?: string;
  wake_up_time?: string;
  bed_time?: string;
}

export const profileService = {
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('auth_user_id', userId)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async createProfile(profile: Profile) {
    const { data, error } = await supabase
      .from('profiles')
      .insert([profile])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Partial<Profile>) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('auth_user_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async saveGoals(userId: string, goalTypes: string[]) {
    // First, delete existing goals to avoid duplicates during onboarding re-runs
    await supabase.from('user_goals').delete().eq('user_id', userId);

    const goals = goalTypes.map(goal => ({
      user_id: userId,
      goal_type: goal
    }));

    const { error } = await supabase.from('user_goals').insert(goals);
    if (error) throw error;
  },

  async savePreferences(userId: string, preferences: any) {
    const { error } = await supabase
      .from('user_preferences')
      .upsert({
        user_id: userId,
        ...preferences,
        updated_at: new Date().toISOString()
      });
    
    if (error) throw error;
  }
};

import { create } from 'zustand';

interface UserState {
  profile: any | null;
  isLoading: boolean;
  setProfile: (profile: any) => void;
  setLoading: (loading: boolean) => void;
  clearProfile: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  isLoading: false,
  setProfile: (profile) => set({ profile }),
  setLoading: (loading) => set({ isLoading: loading }),
  clearProfile: () => set({ profile: null }),
}));

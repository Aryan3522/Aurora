import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';

interface AuthState {
  session: Session | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setSession: (session: Session | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isAuthenticated: false,
  isLoading: true,
  setSession: (session) => set({ 
    session, 
    user: session?.user ?? null, 
    isAuthenticated: !!session,
    isLoading: false 
  }),
  setLoading: (loading) => set({ isLoading: loading }),
}));

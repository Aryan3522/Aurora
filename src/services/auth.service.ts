import { supabase, APP_URL } from './supabase/client';
import { 
  SignUpWithPasswordCredentials, 
  SignInWithPasswordCredentials 
} from '@supabase/supabase-js';

export const authService = {
  async signUp(credentials: SignUpWithPasswordCredentials) {
    const email = 'email' in credentials ? credentials.email : 'phone' in credentials ? credentials.phone : 'unknown';
    console.log('Attempting sign up for:', email);
    
    const { data, error } = await supabase.auth.signUp({
      ...credentials,
      options: {
        emailRedirectTo: APP_URL,
      },
    });
    
    if (error) {
      console.error('Supabase sign up error:', error);
      throw error;
    }
    
    console.log('Sign up successful, verification info sent to:', email);
    return data;
  },

  async signIn(credentials: SignInWithPasswordCredentials) {
    const email = 'email' in credentials ? credentials.email : 'phone' in credentials ? credentials.phone : 'unknown';
    console.log('Attempting sign in for:', email);
    
    const { data, error } = await supabase.auth.signInWithPassword(credentials);
    
    if (error) {
      console.error('Supabase sign in error:', error);
      throw error;
    }
    
    console.log('Sign in successful for:', email);
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${APP_URL}/(auth)/reset-password`,
    });
    if (error) throw error;
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  onAuthStateChange(callback: (session: any) => void) {
    return supabase.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });
  }
};

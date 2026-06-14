import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Application URL for redirects
// In Expo, process.env might sometimes be unreliable depending on the bundler state.
// We provide a solid fallback to ensure the auth flow doesn't break.
export const APP_URL = process.env.EXPO_PUBLIC_APP_URL || 'http://localhost:8081';

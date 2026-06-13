import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../assets/global.css';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuthStore } from '@/src/store/use-auth-store';
import { authService } from '@/src/services/auth.service';
import { useUserStore } from '@/src/store/use-user-store';
import { profileService } from '@/src/services/profile.service';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { session, isLoading: isAuthLoading, setSession } = useAuthStore();
  const { profile, isLoading: isProfileLoading, setProfile, setLoading: setProfileLoading } = useUserStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Initial session check
    authService.getSession()
      .then((session) => {
        setSession(session);
      })
      .catch((error) => {
        console.warn('Supabase session check failed:', error);
        setSession(null);
      });

    // Listen for auth changes
    const { data: { subscription } } = authService.onAuthStateChange((session) => {
      setSession(session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session) {
      setProfileLoading(true);
      profileService.getProfile(session.user.id)
        .then(setProfile)
        .catch((error) => {
          console.warn('Failed to load profile:', error);
          setProfile(null);
        })
        .finally(() => setProfileLoading(false));
    } else {
      setProfile(null);
    }
  }, [session]);

  useEffect(() => {
    if (isAuthLoading || isProfileLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOnboardingGroup = segments[0] === '(onboarding)';

    if (!session) {
      if (segments[0] !== undefined) router.replace('/');
    } else if (!profile) {
      if (!inOnboardingGroup) router.replace('/(onboarding)');
    } else if (inAuthGroup || inOnboardingGroup) {
      router.replace('/(tabs)');
    }
  }, [session, profile, isAuthLoading, isProfileLoading, segments]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ animation: 'fade' }} />
        <Stack.Screen name="(auth)" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

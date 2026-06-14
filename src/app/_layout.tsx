import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Alert } from 'react-native';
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
  const { 
    profile, 
    isLoading: isProfileLoading, 
    setProfile, 
    setLoading: setProfileLoading,
    onboardingSkippedAt,
    setOnboardingSkippedAt,
    _hasHydrated
  } = useUserStore();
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
  }, [setSession]);

  useEffect(() => {
    if (session) {
      setProfileLoading(true);
      profileService.getProfile(session.user.id)
        .then((existingProfile) => {
          // Only update if we actually got a profile back to avoid nulling out persisted data
          if (existingProfile) {
            setProfile(existingProfile);
          }
        })
        .catch((error) => {
          console.warn('Failed to load profile:', error);
        })
        .finally(() => setProfileLoading(false));
    } else {
      // Don't auto-clear the profile here. Allow 'more.tsx' to handle explicit logouts.
      setProfileLoading(false);
    }
  }, [session, setProfile, setProfileLoading]);

  // 5-minute re-engagement logic for skipped onboarding
  useEffect(() => {
    if (onboardingSkippedAt && !profile) {
      const fiveMinutes = 5 * 60 * 1000;
      const timeElapsed = Date.now() - onboardingSkippedAt;
      
      if (timeElapsed >= fiveMinutes) {
        setOnboardingSkippedAt(null); // Reset skip
        router.replace('/(onboarding)');
        return;
      }

      // Set a timer to check again
      const timer = setTimeout(() => {
        setOnboardingSkippedAt(null);
        router.replace('/(onboarding)');
      }, fiveMinutes - timeElapsed);

      return () => clearTimeout(timer);
    }
  }, [onboardingSkippedAt, profile, setOnboardingSkippedAt, router]);

  useEffect(() => {
    if (isAuthLoading || isProfileLoading || !_hasHydrated) return;

    const rootSegment = segments[0];
    const inAuthGroup = rootSegment === '(auth)';
    const inOnboardingGroup = rootSegment === '(onboarding)';
    
    const isEmailConfirmed = session?.user?.confirmed_at || session?.user?.email_confirmed_at;

    if (!session || !isEmailConfirmed) {
      // Not logged in or not confirmed -> Always Landing unless in Auth
      if (!inAuthGroup && rootSegment !== undefined) {
        router.replace('/');
      }
    } else if (!profile) {
      // Logged in but no profile -> Onboarding (unless skipped)
      if (!inOnboardingGroup && !onboardingSkippedAt) {
        router.replace('/(onboarding)');
      }
    } else {
      // Fully authenticated and profiled -> Dashboard
      if (inAuthGroup || inOnboardingGroup || rootSegment === undefined) {
        router.replace('/(tabs)');
      }
    }
  }, [session, profile, isAuthLoading, isProfileLoading, segments, onboardingSkippedAt, _hasHydrated, router]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ animation: 'fade' }} />
        <Stack.Screen name="(auth)/login" options={{ animation: 'fade' }} />
        <Stack.Screen name="(auth)/register" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

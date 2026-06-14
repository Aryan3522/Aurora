import React, { useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { LucideChevronLeft, LucideUserPlus } from 'lucide-react-native';

import { Button } from '@/src/components/ui/button';
import { Typography } from '@/src/components/ui/typography';
import { Input } from '@/src/components/ui/input';
import { authService } from '@/src/services/auth.service';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RegisterScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Missing Information', 'Please fill in all fields to create your account.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Your passwords do not match. Please try again.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Weak Password', 'Password should be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    try {
      console.log('Initiating sign up for:', email);
      await authService.signUp({ email, password });
      
      Alert.alert(
        'Check Your Email', 
        `We've sent a verification link to ${email}. Please confirm your email to activate your account.`,
        [{ text: 'Got it', onPress: () => router.push('/(auth)/login') }]
      );
    } catch (error: any) {
      console.error('Registration screen error:', error);
      // Handle the 429 error gracefully in the UI
      const message = error.message?.includes('rate limit') 
        ? "Too many requests. Please wait a few minutes before trying again."
        : error.message || 'An unexpected error occurred. Please try again.';
      
      Alert.alert('Registration Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#09090B' : '#F8FAFC' }]}>
      <StatusBar style={isDark ? "light" : "dark"} />
      {isDark && (
        <LinearGradient
          colors={['#09090B', '#1E1B4B', '#09090B']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      )}

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.flex}
        >
          <ScrollView 
            style={styles.flex} 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <TouchableOpacity 
              onPress={() => router.back()}
              style={[styles.backButton, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' }]}
              activeOpacity={0.7}
            >
              <LucideChevronLeft size={24} color={isDark ? "#FFFFFF" : "#0F172A"} />
            </TouchableOpacity>

            <View style={styles.header}>
              <View style={[styles.iconContainer, { backgroundColor: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.1)' }]}>
                <LucideUserPlus size={32} color="#6366F1" />
              </View>
              <Typography variant="display" style={styles.title}>Join Aurora</Typography>
              <Typography variant="body" style={styles.subtitle}>
                Create your account to start your personalized health journey with AI.
              </Typography>
            </View>

            <View style={styles.form}>
              <Input 
                label="Email Address"
                placeholder="name@example.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Input 
                label="Password"
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              <Input 
                label="Confirm Password"
                placeholder="••••••••"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                containerClassName="mb-8"
              />
              
              <Button 
                title="Create Account" 
                onPress={handleRegister}
                isLoading={isLoading}
                className="w-full"
                style={{
                  // @ts-ignore
                  boxShadow: '0 10px 15px -3px rgba(59, 130, 246, 0.2), 0 4px 6px -2px rgba(59, 130, 246, 0.1)',
                }}
              />
            </View>

            <View style={styles.footer}>
              <Typography variant="body" style={styles.footerText}>
                Already have an account?{' '}
              </Typography>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Typography variant="body" style={styles.linkText}>
                  Log In
                </Typography>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 32,
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  form: {
    width: '100%',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
  footerText: {
    opacity: 0.8,
  },
  linkText: {
    color: '#6366F1',
    fontWeight: '700',
  },
});

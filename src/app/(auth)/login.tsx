import React, { useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { LucideChevronLeft, LucideShieldCheck } from 'lucide-react-native';

import { Button } from '@/src/components/ui/button';
import { Typography } from '@/src/components/ui/typography';
import { Input } from '@/src/components/ui/input';
import { authService } from '@/src/services/auth.service';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing Credentials', 'Please enter your email and password to log in.');
      return;
    }

    setIsLoading(true);
    try {
      console.log('Initiating sign in for:', email);
      await authService.signIn({ email, password });
      console.log('Sign in call completed');
    } catch (error: any) {
      console.error('Login screen error:', error);
      Alert.alert(
        'Login Failed', 
        error.message || 'Please check your credentials and try again.'
      );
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
                <LucideShieldCheck size={32} color="#6366F1" />
              </View>
              <Typography variant="display" style={styles.title}>Welcome Back</Typography>
              <Typography variant="body" style={styles.subtitle}>
                Sign in to continue your journey with your intelligent health companion.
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
                containerClassName="mb-2"
              />
              
              <TouchableOpacity style={styles.forgotPassword}>
                <Typography variant="small" style={styles.forgotPasswordText}>
                  Forgot Password?
                </Typography>
              </TouchableOpacity>

              <Button 
                title="Log In" 
                onPress={handleLogin}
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
                {"Don't have an account? "}
              </Typography>
              <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                <Typography variant="body" style={styles.linkText}>
                  Sign Up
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
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 32,
    paddingVertical: 4,
  },
  forgotPasswordText: {
    color: '#6366F1',
    fontWeight: '600',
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

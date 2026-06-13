import React, { useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/button';
import { Typography } from '@/src/components/ui/typography';
import { Input } from '@/src/components/ui/input';
import { authService } from '@/src/services/auth.service';
import { LucideChevronLeft } from 'lucide-react-native';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      await authService.signIn({ email, password });
      // Navigation is handled by RootLayout based on session state
    } catch (error: any) {
      Alert.alert('Login Failed', error.message || 'Check your credentials and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1 px-8">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="mt-4 mb-8 w-10 h-10 items-center justify-center bg-secondary-light dark:bg-secondary-dark rounded-full"
          >
            <LucideChevronLeft size={24} color="#3B82F6" />
          </TouchableOpacity>

          <Typography variant="h1" className="mb-2">Welcome Back</Typography>
          <Typography variant="body" className="text-secondary-light dark:text-secondary-dark mb-10">
            Sign in to continue your health journey.
          </Typography>

          <View className="gap-y-2">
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
            
            <TouchableOpacity className="items-end mb-6">
              <Typography variant="small" className="text-primary font-semibold">
                Forgot Password?
              </Typography>
            </TouchableOpacity>

            <Button 
              title="Log In" 
              onPress={handleLogin}
              isLoading={isLoading}
            />
          </View>

          <View className="flex-row justify-center mt-8">
            <Typography variant="body" className="text-secondary-light dark:text-secondary-dark">
              Don&apos;t have an account?{' '}
            </Typography>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Typography variant="body" className="text-primary font-bold">
                Sign Up
              </Typography>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

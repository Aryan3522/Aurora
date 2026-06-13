import React, { useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/button';
import { Typography } from '@/src/components/ui/typography';
import { Input } from '@/src/components/ui/input';
import { authService } from '@/src/services/auth.service';
import { LucideChevronLeft } from 'lucide-react-native';

export default function RegisterScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      await authService.signUp({ email, password });
      Alert.alert(
        'Success', 
        'Account created successfully. Please check your email for verification.',
        [{ text: 'OK', onPress: () => router.push('/(auth)/login') }]
      );
    } catch (error: any) {
      Alert.alert('Registration Failed', error.message || 'An error occurred during sign up.');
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

          <Typography variant="h1" className="mb-2">Create Account</Typography>
          <Typography variant="body" className="text-secondary-light dark:text-secondary-dark mb-10">
            Start your journey towards better health today.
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
            <Input 
              label="Confirm Password"
              placeholder="••••••••"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
            
            <View className="mt-4">
              <Button 
                title="Sign Up" 
                onPress={handleRegister}
                isLoading={isLoading}
              />
            </View>
          </View>

          <View className="flex-row justify-center mt-8 pb-10">
            <Typography variant="body" className="text-secondary-light dark:text-secondary-dark">
              Already have an account?{' '}
            </Typography>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Typography variant="body" className="text-primary font-bold">
                Log In
              </Typography>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

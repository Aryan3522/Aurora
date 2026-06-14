import React, { useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { LucideChevronLeft, LucideKeyRound } from 'lucide-react-native';

import { Button } from '@/src/components/ui/button';
import { Typography } from '@/src/components/ui/typography';
import { Input } from '@/src/components/ui/input';
import { authService } from '@/src/services/auth.service';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert('Missing Email', 'Please enter your email address to receive a reset link.');
      return;
    }

    setIsLoading(true);
    try {
      await authService.resetPassword(email);
      setIsSent(true);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send reset email.');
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
                <LucideKeyRound size={32} color="#6366F1" />
              </View>
              <Typography variant="display" style={styles.title}>
                {isSent ? 'Check Your Email' : 'Reset Password'}
              </Typography>
              <Typography variant="body" style={styles.subtitle}>
                {isSent 
                  ? `We've sent a password reset link to ${email}. Please check your inbox.`
                  : "Enter your email address and we'll send you a link to reset your password."}
              </Typography>
            </View>

            {!isSent ? (
              <View style={styles.form}>
                <Input 
                  label="Email Address"
                  placeholder="name@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  containerClassName="mb-8"
                />
                
                <Button 
                  title="Send Reset Link" 
                  onPress={handleResetPassword}
                  isLoading={isLoading}
                  className="w-full"
                />
              </View>
            ) : (
              <Button 
                title="Back to Login" 
                onPress={() => router.push('/(auth)/login')}
                variant="outline"
                className="w-full"
              />
            )}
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
});

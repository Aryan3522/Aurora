import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Animated, { 
  FadeInDown, 
  FadeIn, 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  withSequence,
  Easing,
  SlideInDown
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { LucideMic, LucideDroplet, LucideMoon, LucideCheckCircle, LucideUtensils } from 'lucide-react-native';

import { Typography } from '@/src/components/ui/typography';
import { Button } from '@/src/components/ui/button';

const { width } = Dimensions.get('window');

// Feature Badge Component
const FeatureBadge = ({ icon: Icon, text, delay, color, top, left, right }: any) => {
  const float = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(
      withSequence(
        withTiming(-5, { duration: 2500 + Math.random() * 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(5, { duration: 2500 + Math.random() * 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));

  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).duration(800).springify()}
      style={[styles.featureBadge, animatedStyle, { top, left, right }]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: `${color}20` }]}>
        <Icon size={16} color={color} />
      </View>
      <Typography variant="small" style={styles.featureText}>{text}</Typography>
    </Animated.View>
  );
};

export default function WelcomeScreen() {
  const router = useRouter();
  const pulse = useSharedValue(0.8);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.8, { duration: 3000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: 0.8 - (pulse.value - 0.8), // Fades slightly as it grows
  }));

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background Gradient */}
      <LinearGradient
        colors={['#09090B', '#1E1B4B', '#09090B']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Floating Features Section */}
        <View style={styles.heroSection}>
          {/* Central Aurora Orb */}
          <View style={styles.orbContainer}>
            <Animated.View style={[styles.orbGlow, orbStyle]}>
              <LinearGradient
                colors={['rgba(99, 102, 241, 0.4)', 'rgba(139, 92, 246, 0)']}
                style={[StyleSheet.absoluteFill, styles.orbGradient]}
              />
            </Animated.View>
            <View style={styles.orbCore}>
              <LucideMic size={40} color="#FFFFFF" />
            </View>
          </View>

          {/* Floating Badges */}
          <FeatureBadge 
            icon={LucideDroplet} text="Hydration" delay={300} color="#06B6D4" 
            top="10%" left={20} 
          />
          <FeatureBadge 
            icon={LucideMoon} text="Sleep" delay={500} color="#8B5CF6" 
            top="25%" right={15} 
          />
          <FeatureBadge 
            icon={LucideCheckCircle} text="Habits" delay={700} color="#10B981" 
            top="65%" left={10} 
          />
          <FeatureBadge 
            icon={LucideUtensils} text="Nutrition" delay={900} color="#F59E0B" 
            top="55%" right={20} 
          />
        </View>

        {/* Text & Actions Section */}
        <Animated.View 
          entering={SlideInDown.delay(1000).duration(800).springify()}
          style={styles.contentSection}
        >
          <Animated.View entering={FadeIn.delay(1200).duration(800)}>
            <Typography style={styles.welcomeText}>Welcome to</Typography>
            <Typography variant="display" style={styles.brandText}>Aurora</Typography>
            <Typography variant="bodyLarge" style={styles.subtitleText}>
              Your intelligent health companion. Track your habits, sleep, nutrition, and hydration with the power of voice AI.
            </Typography>
          </Animated.View>

          <View style={styles.actionContainer}>
            <Button 
              title="Get Started" 
              onPress={() => router.push('/(auth)/register')}
              className="w-full mb-4 shadow-lg shadow-primary/30"
            />
            
            <TouchableOpacity 
              onPress={() => router.push('/(auth)/login')}
              style={styles.loginButton}
              activeOpacity={0.7}
            >
              <Typography style={styles.loginButtonText}>
                I already have an account
              </Typography>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  heroSection: {
    flex: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginTop: 40,
  },
  orbContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbCore: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 10,
    zIndex: 10,
  },
  orbGlow: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    zIndex: 1,
  },
  orbGradient: {
    flex: 1,
    borderRadius: 120,
  },
  featureBadge: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    zIndex: 5,
  },
  iconWrapper: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  featureText: {
    color: '#F8FAFC',
    fontWeight: '600',
  },
  contentSection: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'flex-end',
    paddingBottom: 40,
  },
  welcomeText: {
    color: '#A1A1AA',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 4,
    textAlign: 'center',
  },
  brandText: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 56,
  },
  subtitleText: {
    color: '#A1A1AA',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  actionContainer: {
    width: '100%',
  },
  loginButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#F8FAFC',
    fontWeight: '600',
    fontSize: 16,
  },
});

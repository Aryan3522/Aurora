import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  Easing
} from 'react-native-reanimated';
import { LucideMic } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function VoiceCompanionFAB() {
  const router = useRouter();
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [pulse]);


  const animatedGlowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: Math.max(0, 2 - pulse.value), 
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.glow, animatedGlowStyle]}>
        <LinearGradient
          colors={['rgba(99, 102, 241, 0.4)', 'rgba(99, 102, 241, 0)']}
          style={[StyleSheet.absoluteFill, styles.gradient]}
        />
      </Animated.View>

      <TouchableOpacity 
        activeOpacity={0.8} 
        style={styles.button}
        onPress={() => router.push('/(tabs)/ai')}
      >
        <LinearGradient
          colors={['#6366F1', '#4F46E5']}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <LucideMic size={28} color="#FFFFFF" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 87, // 85 (TabBar height) + 2 (spacing)
    right: 24,
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    zIndex: 999,
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    // @ts-ignore
    boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)',
    elevation: 8,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
  },
  glow: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
  },
});

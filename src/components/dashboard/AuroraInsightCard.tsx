import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  Easing
} from 'react-native-reanimated';
import { LucideSparkles } from 'lucide-react-native';
import { Typography } from '../ui/typography';
import { LinearGradient } from 'expo-linear-gradient';

interface AuroraInsightCardProps {
  insight: string;
}

export function AuroraInsightCard({ insight }: AuroraInsightCardProps) {
  const pulse = useSharedValue(0.8);
  const float = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.8, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    float.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        withTiming(4, { duration: 3000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [pulse, float]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
    transform: [{ scale: 1 + (pulse.value - 0.8) * 0.1 }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {/* Background Glow */}
      <Animated.View style={[StyleSheet.absoluteFill, styles.glowContainer, glowStyle]}>
        <LinearGradient
          colors={['rgba(99, 102, 241, 0.15)', 'rgba(139, 92, 246, 0.05)']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </Animated.View>

      <TouchableOpacity activeOpacity={0.9} style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <LucideSparkles size={20} color="#8B5CF6" />
          </View>
          <Typography variant="small" className="text-companion font-semibold tracking-wide uppercase ml-2" numberOfLines={1}>
            Aurora Insight
          </Typography>
        </View>
        <Typography variant="h3" className="mt-3 text-primary-light dark:text-primary-dark leading-tight">
          {insight}
        </Typography>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(24, 24, 27, 0.6)', // Glassmorphism base
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  glowContainer: {
    borderRadius: 24,
  },
  card: {
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

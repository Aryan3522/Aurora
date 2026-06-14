import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop, G } from 'react-native-svg';
import Animated, { 
  useAnimatedProps, 
  useSharedValue, 
  withTiming, 
  Easing,
  interpolate,
  useAnimatedStyle
} from 'react-native-reanimated';
import { Typography } from '../ui/typography';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface HealthOverviewRingProps {
  score: number;
  hydrationPercent: number;
  sleepPercent: number;
  habitPercent: number;
  nutritionPercent: number;
  size?: number;
}

export function HealthOverviewRing({ 
  score, 
  hydrationPercent,
  sleepPercent,
  habitPercent,
  nutritionPercent,
  size = 280 
}: HealthOverviewRingProps) {
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  // Animation values
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 1500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [score, progress]);

  // Main score ring (thick, gradient)
  const animatedMainProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference - (circumference * (score / 100)) * progress.value;
    return {
      strokeDashoffset,
    };
  });

  // Calculate inner rings
  const innerRadius1 = radius - 32;
  const innerRadius2 = radius - 56;
  const innerRadius3 = radius - 80;
  
  const innerCircumference1 = innerRadius1 * 2 * Math.PI;
  const innerCircumference2 = innerRadius2 * 2 * Math.PI;
  const innerCircumference3 = innerRadius3 * 2 * Math.PI;

  const animatedHydrationProps = useAnimatedProps(() => ({
    strokeDashoffset: innerCircumference1 - (innerCircumference1 * (hydrationPercent / 100)) * progress.value,
  }));
  
  const animatedSleepProps = useAnimatedProps(() => ({
    strokeDashoffset: innerCircumference2 - (innerCircumference2 * (sleepPercent / 100)) * progress.value,
  }));

  const animatedHabitProps = useAnimatedProps(() => ({
    strokeDashoffset: innerCircumference3 - (innerCircumference3 * (habitPercent / 100)) * progress.value,
  }));

  const scoreStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0.5, 1], [0, 1]),
    transform: [{ scale: interpolate(progress.value, [0.5, 1], [0.8, 1]) }]
  }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* 
        We shift the viewBox so that (0,0) is in the center of the SVG.
        This means any rotation happens automatically around the center, 
        eliminating the need for 'originX/Y' or 'transform-origin' props.
      */}
      <Svg 
        width={size} 
        height={size} 
        viewBox={`${-size/2} ${-size/2} ${size} ${size}`}
        style={StyleSheet.absoluteFill}
      >
        <Defs>
          <LinearGradient id="mainGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#3B82F6" />
            <Stop offset="100%" stopColor="#8B5CF6" />
          </LinearGradient>
          <LinearGradient id="hydrationGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#06B6D4" />
            <Stop offset="100%" stopColor="#3B82F6" />
          </LinearGradient>
        </Defs>

        {/* Background Tracks */}
        <Circle cx={0} cy={0} r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} fill="none" />
        <Circle cx={0} cy={0} r={innerRadius1} stroke="rgba(255,255,255,0.03)" strokeWidth={12} fill="none" />
        <Circle cx={0} cy={0} r={innerRadius2} stroke="rgba(255,255,255,0.03)" strokeWidth={12} fill="none" />
        <Circle cx={0} cy={0} r={innerRadius3} stroke="rgba(255,255,255,0.03)" strokeWidth={12} fill="none" />

        {/* 
          All circles start rotated -90deg to begin at the top.
          Since (0,0) is the center, a simple transform works without origins.
        */}
        <G transform="rotate(-90)">
          <AnimatedCircle
            cx={0} cy={0} r={radius}
            stroke="url(#mainGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            animatedProps={animatedMainProps}
            fill="none"
          />
          
          <AnimatedCircle
            cx={0} cy={0} r={innerRadius1}
            stroke="url(#hydrationGrad)"
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={innerCircumference1}
            animatedProps={animatedHydrationProps}
            fill="none"
          />

          <AnimatedCircle
            cx={0} cy={0} r={innerRadius2}
            stroke="#8B5CF6"
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={innerCircumference2}
            animatedProps={animatedSleepProps}
            fill="none"
          />

          <AnimatedCircle
            cx={0} cy={0} r={innerRadius3}
            stroke="#10B981"
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={innerCircumference3}
            animatedProps={animatedHabitProps}
            fill="none"
          />
        </G>
      </Svg>

      {/* Center Score Text */}
      <Animated.View style={[{ alignItems: 'center', justifyContent: 'center' }, scoreStyle]}>
        <Typography variant="small" className="text-secondary-light dark:text-secondary-dark font-medium tracking-widest uppercase mb-1">
          WELLNESS
        </Typography>
        <Typography 
          style={{ fontSize: 56, fontWeight: '700', color: '#F8FAFC', lineHeight: 64 }}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {Math.round(score)}
        </Typography>
      </Animated.View>
    </View>
  );
}

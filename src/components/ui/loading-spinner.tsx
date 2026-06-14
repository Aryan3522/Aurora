import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { theme } from '@/src/constants/theme';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  fullScreen?: boolean;
  className?: string;
}

export const LoadingSpinner = ({
  size = 'large',
  color = theme.colors.primary,
  fullScreen = false,
  className = '',
}: LoadingSpinnerProps) => {
  if (fullScreen) {
    return (
      <View className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark">
        <ActivityIndicator size={size} color={color} />
      </View>
    );
  }

  return (
    <View className={`items-center justify-center p-4 ${className}`}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

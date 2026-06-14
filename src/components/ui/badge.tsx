import React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';
  className?: string;
}

export const Badge = ({ label, variant = 'primary', className = '' }: BadgeProps) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'secondary':
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
      case 'success':
        return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300';
      case 'warning':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300';
      case 'error':
        return 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300';
      case 'outline':
        return 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <View className={`px-2.5 py-0.5 rounded-full ${getVariantStyles().split(' ').filter(s => s.startsWith('bg') || s.startsWith('border')).join(' ')} ${className}`}>
      <Text className={`text-[12px] font-semibold ${getVariantStyles().split(' ').filter(s => s.startsWith('text')).join(' ')}`}>
        {label}
      </Text>
    </View>
  );
};

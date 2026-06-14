import React from 'react';
import { View } from 'react-native';

interface ProgressBarProps {
  progress: number; // 0 to 1
  height?: number;
  color?: string;
  className?: string;
}

export const ProgressBar = ({ 
  progress, 
  height = 8, 
  color = '#3B82F6', 
  className = '' 
}: ProgressBarProps) => {
  const clampedProgress = Math.max(0, Math.min(1, progress));
  
  return (
    <View 
      className={`w-full bg-slate-100 dark:bg-slate-800 overflow-hidden ${className}`}
      style={{ height, borderRadius: height / 2 }}
    >
      <View 
        className="h-full"
        style={{ 
          width: `${clampedProgress * 100}%`, 
          backgroundColor: color,
          borderRadius: height / 2
        }}
      />
    </View>
  );
};

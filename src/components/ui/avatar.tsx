import React from 'react';
import { View, Image, Text } from 'react-native';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = {
  sm: 32,
  md: 48,
  lg: 64,
  xl: 96,
};

export const Avatar = ({ source, name, size = 'md', className = '' }: AvatarProps) => {
  const diameter = sizes[size];
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <View 
      className={`bg-slate-200 dark:bg-slate-700 items-center justify-center overflow-hidden ${className}`}
      style={{ width: diameter, height: diameter, borderRadius: diameter / 2 }}
    >
      {source ? (
        <Image 
          source={{ uri: source }} 
          style={{ width: diameter, height: diameter }} 
        />
      ) : (
        <Text 
          className="text-slate-600 dark:text-slate-300 font-bold"
          style={{ fontSize: diameter * 0.4 }}
        >
          {name ? getInitials(name) : '?'}
        </Text>
      )}
    </View>
  );
};

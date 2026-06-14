import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  contentContainerClassName?: string;
}

export const Card = ({
  children,
  title,
  subtitle,
  className = '',
  contentContainerClassName = '',
  style = {},
  ...props
}: CardProps & { style?: any }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View
      className={`bg-surface-light dark:bg-surface-dark p-5 ${className}`}
      style={[
        {
          borderRadius: 24,
          borderWidth: isDark ? 1 : 0,
          borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
          // @ts-ignore
          boxShadow: isDark 
            ? 'none' 
            : '0 8px 16px 0 rgba(0, 0, 0, 0.08)',
          elevation: isDark ? 0 : 4, // for android
        },
        style
      ]}
      {...props}
    >
      {(title || subtitle) && (
        <View className="mb-5">
          {title && (
            <Text className="text-xl font-bold text-primary-light dark:text-primary-dark tracking-tight">
              {title}
            </Text>
          )}
          {subtitle && (
            <Text className="text-sm text-secondary-light dark:text-secondary-dark mt-1 font-medium">
              {subtitle}
            </Text>
          )}
        </View>
      )}
      <View className={contentContainerClassName}>{children}</View>
    </View>
  );
};

import React from 'react';
import { View, Text, ViewProps } from 'react-native';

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
  ...props
}: CardProps) => {
  return (
    <View
      className={`bg-surface-light dark:bg-surface-dark rounded-lg p-5 shadow-sm ${className}`}
      {...props}
    >
      {(title || subtitle) && (
        <View className="mb-4">
          {title && (
            <Text className="text-xl font-semibold text-primary-light dark:text-primary-dark">
              {title}
            </Text>
          )}
          {subtitle && (
            <Text className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
              {subtitle}
            </Text>
          )}
        </View>
      )}
      <View className={contentContainerClassName}>{children}</View>
    </View>
  );
};

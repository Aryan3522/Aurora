import React from 'react';
import { View } from 'react-native';
import { Typography } from './typography';
import { LucideIcon } from 'lucide-react-native';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState = ({
  title,
  description,
  icon: Icon,
  action,
  className = '',
}: EmptyStateProps) => {
  return (
    <View className={`flex-1 items-center justify-center p-8 ${className}`}>
      {Icon && (
        <View className="mb-4 p-4 bg-slate-100 dark:bg-slate-800 rounded-full">
          <Icon size={48} color="#94A3B8" />
        </View>
      )}
      <Typography variant="h3" className="text-center mb-2">
        {title}
      </Typography>
      {description && (
        <Typography variant="body" className="text-center text-slate-500 dark:text-slate-400 mb-6">
          {description}
        </Typography>
      )}
      {action}
    </View>
  );
};

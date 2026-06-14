import React from 'react';
import { View } from 'react-native';
import { Typography } from './typography';
import { Button } from './button';
import { AlertCircle } from 'lucide-react-native';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState = ({
  title = 'Something went wrong',
  message = 'We encountered an error while loading this data. Please try again.',
  onRetry,
  className = '',
}: ErrorStateProps) => {
  return (
    <View className={`flex-1 items-center justify-center p-8 ${className}`}>
      <View className="mb-4 p-4 bg-rose-100 dark:bg-rose-900/30 rounded-full">
        <AlertCircle size={48} color="#E11D48" />
      </View>
      <Typography variant="h3" className="text-center mb-2">
        {title}
      </Typography>
      <Typography variant="body" className="text-center text-slate-500 dark:text-slate-400 mb-6">
        {message}
      </Typography>
      {onRetry && (
        <Button 
          title="Try Again" 
          onPress={onRetry} 
          variant="primary"
          className="w-full max-w-[200px]"
        />
      )}
    </View>
  );
};

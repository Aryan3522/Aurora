import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { theme } from '@/src/constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
  inputClassName?: string;
}

export const Input = ({
  label,
  error,
  containerClassName = '',
  inputClassName = '',
  ...props
}: InputProps) => {
  return (
    <View className={`w-full mb-4 ${containerClassName}`}>
      {label && (
        <Text className="text-sm font-medium text-secondary-light dark:text-secondary-dark mb-2 ml-1">
          {label}
        </Text>
      )}
      <TextInput
        className={`h-14 rounded-md px-4 bg-secondary-light dark:bg-secondary-dark text-primary-light dark:text-primary-dark border-transparent focus:border-primary ${
          error ? 'border-error' : ''
        } ${inputClassName}`}
        placeholderTextColor={theme.colors.text.secondaryLight}
        {...props}
      />
      {error && (
        <Text className="text-xs text-error mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
};

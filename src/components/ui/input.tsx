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
        <Text 
          className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 ml-1"
          numberOfLines={1}
        >
          {label}
        </Text>
      )}
      <TextInput
        className={`h-14 px-4 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white border focus:border-primary ${
          error ? 'border-red-500' : 'border-slate-200 dark:border-slate-700/50'
        } ${inputClassName}`}
        style={{ borderRadius: 16 }}
        placeholderTextColor={theme.colors.text.secondaryDark}
        {...props}
      />
      {error && (
        <Text className="text-xs text-red-500 mt-1 ml-1" numberOfLines={1}>{error}</Text>
      )}
    </View>
  );
};

import React from 'react';
import { Text, TextProps, Platform } from 'react-native';

interface TypographyProps extends TextProps {
  variant?: 'displayLarge' | 'displayMedium' | 'h1' | 'h2' | 'h3' | 'bodyLarge' | 'body' | 'caption' | 'small' | 'display'; // kept display for backward compatibility
  className?: string;
  numberOfLines?: number;
}

export const Typography = ({
  variant = 'body',
  className = '',
  children,
  numberOfLines,
  ...props
}: TypographyProps) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'displayLarge':
      case 'display': // Map legacy 'display' to 'displayLarge'
        return 'text-[40px] font-bold leading-[48px] tracking-tight';
      case 'displayMedium':
        return 'text-[32px] font-bold leading-[40px] tracking-tight';
      case 'h1':
        return 'text-[28px] font-bold leading-[34px] tracking-tight';
      case 'h2':
        return 'text-[24px] font-semibold leading-[30px] tracking-tight';
      case 'h3':
        return 'text-[20px] font-semibold leading-[28px] tracking-tight';
      case 'bodyLarge':
        return 'text-[18px] font-normal leading-[26px]';
      case 'body':
        return 'text-[16px] font-normal leading-[24px]';
      case 'caption':
        return 'text-[14px] font-normal leading-[20px]';
      case 'small':
        return 'text-[12px] font-normal leading-[16px]';
      default:
        return 'text-[16px] font-normal leading-[24px]';
    }
  };

  const getThemeColor = () => {
    // Determine the base color based on variant if not overridden
    switch (variant) {
      case 'displayLarge':
      case 'displayMedium':
      case 'display':
      case 'h1':
      case 'h2':
      case 'h3':
        return 'text-slate-900 dark:text-slate-50'; // Premium high contrast
      case 'bodyLarge':
      case 'body':
        return 'text-slate-700 dark:text-slate-200'; // Softer body
      case 'caption':
      case 'small':
        return 'text-slate-500 dark:text-slate-400'; // Muted
      default:
        return 'text-slate-900 dark:text-slate-50';
    }
  };

  return (
    <Text
      className={`${getVariantStyles()} ${getThemeColor()} ${className}`}
      numberOfLines={numberOfLines}
      // Help prevent clipping on some Android devices with custom fonts or line heights
      style={Platform.OS === 'android' ? { includeFontPadding: false } : {}}
      {...props}
    >
      {children}
    </Text>
  );
};


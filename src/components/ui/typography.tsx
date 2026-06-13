import React from 'react';
import { Text, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
  variant?: 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'bodyLarge' | 'caption' | 'small';
  className?: string;
}

export const Typography = ({
  variant = 'body',
  className = '',
  children,
  ...props
}: TypographyProps) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'display':
        return 'text-[40px] font-bold leading-[48px]';
      case 'h1':
        return 'text-[28px] font-bold leading-[34px]';
      case 'h2':
        return 'text-[24px] font-semibold leading-[30px]';
      case 'h3':
        return 'text-[20px] font-semibold leading-[26px]';
      case 'bodyLarge':
        return 'text-[18px] font-normal leading-[24px]';
      case 'body':
        return 'text-[16px] font-normal leading-[22px]';
      case 'caption':
        return 'text-[14px] font-normal leading-[20px]';
      case 'small':
        return 'text-[12px] font-normal leading-[16px]';
      default:
        return 'text-[16px] font-normal';
    }
  };

  const getThemeColor = () => {
    if (className.includes('text-')) return ''; // Allow override
    return 'text-primary-light dark:text-primary-dark';
  };

  return (
    <Text
      className={`${getVariantStyles()} ${getThemeColor()} ${className}`}
      {...props}
    >
      {children}
    </Text>
  );
};

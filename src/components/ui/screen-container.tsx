import React from 'react';
import { View, SafeAreaView, StatusBar, Platform, ScrollView } from 'react-native';
import { useColorScheme } from 'nativewind';

interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  className?: string;
  withSafeArea?: boolean;
}

export const ScreenContainer = ({
  children,
  scrollable = false,
  className = '',
  withSafeArea = true,
}: ScreenContainerProps) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const Content = scrollable ? ScrollView : View;
  const Wrapper = withSafeArea ? SafeAreaView : View;

  return (
    <Wrapper className="flex-1 bg-background-light dark:bg-background-dark">
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'} 
        backgroundColor="transparent"
        translucent
      />
      <Content 
        className={`flex-1 ${className}`}
        contentContainerStyle={scrollable ? { flexGrow: 1 } : {}}
      >
        {children}
      </Content>
    </Wrapper>
  );
};

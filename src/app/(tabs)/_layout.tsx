import React from 'react';
import { Tabs } from 'expo-router';
import { LucideHome, LucideDroplet, LucideMoon, LucideCheckCircle, LucideUtensils, LucideMic } from 'lucide-react-native';
import { View, TouchableOpacity } from 'react-native';
import { theme } from '@/src/constants/theme';

const AIButton = ({ onPress }: { onPress: () => void }) => (
  <TouchableOpacity 
    onPress={onPress}
    className="bg-companion w-16 h-16 rounded-full items-center justify-center -mt-8 shadow-lg shadow-companion/30"
    activeOpacity={0.8}
  >
    <LucideMic size={32} color="white" />
  </TouchableOpacity>
);

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 0,
          height: 85,
          paddingBottom: 25,
          paddingTop: 10,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: '#94A3B8',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <LucideHome size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="hydration"
        options={{
          title: 'Hydration',
          tabBarIcon: ({ color }) => <LucideDroplet size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          title: '',
          tabBarButton: (props: any) => (
            <AIButton onPress={() => props.onPress()} />
          ),
        }}
      />
      <Tabs.Screen
        name="habits"
        options={{
          title: 'Habits',
          tabBarIcon: ({ color }) => <LucideCheckCircle size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ color }) => <LucideUtensils size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}

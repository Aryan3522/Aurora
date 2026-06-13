import React from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { useUserStore } from '@/src/store/use-user-store';
import { authService } from '@/src/services/auth.service';
import { LucideMoon, LucideUtensils, LucideUser, LucideSettings, LucideLogOut, LucideChevronRight } from 'lucide-react-native';

export default function MoreScreen() {
  const { profile, clearProfile } = useUserStore();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            try {
              await authService.signOut();
              clearProfile();
            } catch (error) {
              Alert.alert('Error', 'Failed to log out.');
            }
          }
        }
      ]
    );
  };

  const MenuLink = ({ icon: Icon, title, subtitle, color, onPress }: any) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} className="mb-4">
      <Card className="p-4 flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 rounded-full items-center justify-center mr-4" style={{ backgroundColor: `${color}15` }}>
            <Icon size={24} color={color} />
          </View>
          <View className="flex-1">
            <Typography variant="bodyLarge" className="font-bold">{title}</Typography>
            {subtitle && <Typography variant="small" className="text-secondary-light dark:text-secondary-dark">{subtitle}</Typography>}
          </View>
        </View>
        <LucideChevronRight size={20} color="#94A3B8" />
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1 px-6 pt-4">
        <Typography variant="h1" className="mb-6">More</Typography>

        {/* Profile Section */}
        <View className="items-center mb-8">
          <View className="w-24 h-24 rounded-full bg-primary/10 items-center justify-center mb-4">
            <LucideUser size={48} color="#3B82F6" />
          </View>
          <Typography variant="h2">{profile?.name || 'User'}</Typography>
          <Typography variant="body" className="text-secondary-light dark:text-secondary-dark">{profile?.activity_level} Activity</Typography>
        </View>

        <View className="mb-8">
          <Typography variant="caption" className="text-secondary-light dark:text-secondary-dark mb-4 uppercase tracking-widest font-bold">Health Tracking</Typography>
          <MenuLink 
            icon={LucideMoon} 
            title="Sleep" 
            subtitle="View sleep trends and duration" 
            color="#8B5CF6" 
            onPress={() => {}} 
          />
          <MenuLink 
            icon={LucideUtensils} 
            title="Nutrition" 
            subtitle="Track meals and macro nutrients" 
            color="#F59E0B" 
            onPress={() => {}} 
          />
        </View>

        <View className="mb-10">
          <Typography variant="caption" className="text-secondary-light dark:text-secondary-dark mb-4 uppercase tracking-widest font-bold">Account</Typography>
          <MenuLink 
            icon={LucideSettings} 
            title="Preferences" 
            color="#64748B" 
            onPress={() => {}} 
          />
          <TouchableOpacity 
            onPress={handleLogout}
            className="flex-row items-center p-4 rounded-lg bg-red-50 dark:bg-red-950/30"
          >
            <LucideLogOut size={20} color="#EF4444" className="mr-3" />
            <Typography className="text-red-500 font-bold">Log Out</Typography>
          </TouchableOpacity>
        </View>

        <View className="items-center mb-10">
          <Typography variant="small" className="text-muted-light dark:text-muted-dark">Aurora Health v1.0.0</Typography>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

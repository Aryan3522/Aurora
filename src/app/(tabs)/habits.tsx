import React, { useState, useEffect } from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert, Modal } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { useUserStore } from '@/src/store/use-user-store';
import { habitService } from '@/src/services/habit.service';
import { LucideCheckCircle, LucidePlus, LucideX, LucideCircle } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { supabase } from '@/src/services/supabase/client';

export default function HabitsScreen() {
  const { profile } = useUserStore();
  const [habits, setHabits] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newHabit, setNewHabit] = useState({ title: '', description: '' });
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    if (!profile) return;
    try {
      const [habList, logList] = await Promise.all([
        habitService.getHabits(profile.auth_user_id),
        habitService.getDailyLogs(profile.auth_user_id)
      ]);
      setHabits(habList);
      setLogs(logList);
    } catch (error) {
      console.error('Failed to fetch habits:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [profile]);

  const handleToggleHabit = async (habitId: string) => {
    if (!profile) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    try {
      await habitService.toggleHabit(profile.auth_user_id, habitId, 'completed');
      await fetchData();
    } catch (error) {
      Alert.alert('Error', 'Failed to update habit.');
    }
  };

  const createHabit = async () => {
    if (!newHabit.title) return;
    setIsLoading(true);
    try {
      const { error } = await supabase.from('habits').insert([{
        user_id: profile.auth_user_id,
        title: newHabit.title,
        description: newHabit.description,
        frequency: 'daily',
        is_active: true
      }]);
      if (error) throw error;
      setNewHabit({ title: '', description: '' });
      setIsModalVisible(false);
      await fetchData();
    } catch (error) {
      Alert.alert('Error', 'Failed to create habit.');
    } finally {
      setIsLoading(false);
    }
  };

  const isCompleted = (habitId: string) => {
    return logs.some(log => log.habit_id === habitId && log.status === 'completed');
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 px-6 pt-4">
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Typography variant="h1">Habits</Typography>
            <Typography variant="body" className="text-secondary-light dark:text-secondary-dark">
              Building consistency every day.
            </Typography>
          </View>
          <TouchableOpacity 
            onPress={() => setIsModalVisible(true)}
            className="w-12 h-12 bg-primary rounded-full items-center justify-center shadow-lg"
          >
            <LucidePlus size={24} color="white" />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {habits.length === 0 ? (
            <Card className="p-8 items-center mt-10">
              <Typography className="text-secondary-light dark:text-secondary-dark mb-4 text-center">
                You haven&apos;t created any habits yet. Start by adding your first one!
              </Typography>
              <Button title="Add Habit" onPress={() => setIsModalVisible(true)} />
            </Card>
          ) : (
            <View className="gap-y-4 mb-10">
              {habits.map(habit => (
                <TouchableOpacity 
                  key={habit.id} 
                  onPress={() => handleToggleHabit(habit.id)}
                  activeOpacity={0.7}
                >
                  <Card className={`p-5 flex-row items-center justify-between border-2 ${isCompleted(habit.id) ? 'border-habits bg-habits/5' : 'border-transparent'}`}>
                    <View className="flex-1 mr-4">
                      <Typography variant="h3" className={isCompleted(habit.id) ? 'text-habits line-through opacity-60' : ''}>
                        {habit.title}
                      </Typography>
                      {habit.description && (
                        <Typography variant="small" className="text-secondary-light dark:text-secondary-dark mt-1">
                          {habit.description}
                        </Typography>
                      )}
                    </View>
                    <View className={`w-10 h-10 rounded-full items-center justify-center ${isCompleted(habit.id) ? 'bg-habits' : 'bg-secondary-light dark:bg-secondary-dark'}`}>
                       {isCompleted(habit.id) ? (
                         <LucideCheckCircle size={24} color="white" />
                       ) : (
                         <LucideCircle size={24} color="#94A3B8" />
                       )}
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Create Habit Modal */}
        <Modal
          visible={isModalVisible}
          animationType="slide"
          transparent={true}
        >
          <View className="flex-1 bg-black/50 justify-end">
            <View className="bg-background-light dark:bg-background-dark rounded-t-[32px] p-8 pb-12">
              <View className="flex-row justify-between items-center mb-6">
                <Typography variant="h2">New Habit</Typography>
                <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                  <LucideX size={24} color="#94A3B8" />
                </TouchableOpacity>
              </View>

              <Input 
                label="Habit Name" 
                placeholder="e.g. Morning Meditation" 
                value={newHabit.title}
                onChangeText={t => setNewHabit({...newHabit, title: t})}
              />
              <Input 
                label="Description (Optional)" 
                placeholder="e.g. 10 minutes of calm" 
                value={newHabit.description}
                onChangeText={t => setNewHabit({...newHabit, description: t})}
              />

              <Button 
                title="Create Habit" 
                onPress={createHabit} 
                className="mt-4"
                isLoading={isLoading}
              />
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

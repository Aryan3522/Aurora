import React, { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { useUserStore } from '@/src/store/use-user-store';
import { habitService } from '@/src/services/habit.service';
import { LucideCheckCircle, LucidePlus, LucideX, LucideCircle, LucideTrash2, LucideTarget } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown, FadeOutDown, Layout } from 'react-native-reanimated';

export default function HabitsScreen() {
  const { profile, habits: localHabits, habitLogs: localLogs } = useUserStore();
  const [habits, setHabits] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newHabit, setNewHabit] = useState({ title: '', description: '' });
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = useCallback(async () => {
    const userId = profile?.id || 'guest';
    try {
      const [habList, logList] = await Promise.all([
        habitService.getHabits(userId),
        habitService.getDailyLogs(userId)
      ]);
      setHabits(habList);
      setLogs(logList);
    } catch (error) {
      console.error('Failed to fetch habits:', error);
    }
  }, [profile?.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData, localHabits, localLogs]);

  const handleToggleHabit = async (habitId: string) => {
    const userId = profile?.id || 'guest';
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    try {
      await habitService.toggleHabit(userId, habitId, 'completed');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to update habit.');
    }
  };

  const handleDeleteHabit = async (habitId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await habitService.deleteHabit(habitId);
    } catch (error: any) {
      Alert.alert('Error', 'Failed to delete habit.');
    }
  };

  const createHabit = async () => {
    if (!newHabit.title) return;
    const userId = profile?.id || 'guest';
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsLoading(true);
    try {
      await habitService.addHabit(userId, newHabit.title, newHabit.description);
      setNewHabit({ title: '', description: '' });
      setIsModalVisible(false);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create habit.');
    } finally {
      setIsLoading(false);
    }
  };

  const isCompleted = (habitId: string) => {
    return logs.some(log => log.habit_id === habitId && log.status === 'completed');
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 px-6 pt-8">
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Typography variant="h1" className="mb-2">Habits</Typography>
            <Typography variant="body">
              Building consistency every day.
            </Typography>
          </View>
          <TouchableOpacity 
            onPress={() => setIsModalVisible(true)}
            className="w-14 h-14 bg-blue-500 rounded-[20px] items-center justify-center shadow-sm"
            activeOpacity={0.8}
          >
            <LucidePlus size={28} color="white" />
          </TouchableOpacity>
        </View>

        <ScrollView 
          className="flex-1" 
          contentContainerStyle={{ paddingBottom: 60 }}
          showsVerticalScrollIndicator={false}
        >
          {habits.length === 0 ? (
            <Animated.View entering={FadeInDown.duration(400)}>
              <Card className="items-center py-12 border-dashed border-2 border-slate-200 dark:border-white/10 bg-transparent shadow-none mt-4">
                <View className="w-16 h-16 rounded-[20px] bg-slate-100 dark:bg-white/5 items-center justify-center mb-5">
                   <LucideTarget size={32} color="#71717A" />
                </View>
                <Typography variant="body" className="text-center mb-6 px-4">
                  You haven&apos;t created any habits yet. Start by adding your first one!
                </Typography>
                <TouchableOpacity 
                  onPress={() => setIsModalVisible(true)}
                  className="bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/10 px-8 py-3 rounded-full"
                >
                  <Typography className="font-bold text-base">Add Habit</Typography>
                </TouchableOpacity>
              </Card>
            </Animated.View>
          ) : (
            <View className="gap-4">
              {habits.map((habit, index) => (
                <Animated.View 
                  key={habit.id} 
                  entering={FadeInDown.delay(index * 50)}
                  exiting={FadeOutDown.duration(300)}
                  layout={Layout.springify()}
                >
                  <Card 
                    className={`flex-row items-center justify-between p-4 py-4 transition-colors ${isCompleted(habit.id) ? 'border-emerald-500/30 bg-emerald-500/5' : ''}`}
                    style={{ padding: 16 }}
                  >
                    <TouchableOpacity 
                      className="flex-1 flex-row items-center pr-4"
                      onPress={() => handleToggleHabit(habit.id)}
                      activeOpacity={0.7}
                    >
                      <View className={`w-12 h-12 rounded-xl items-center justify-center mr-4 ${isCompleted(habit.id) ? 'bg-emerald-500' : 'bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10'}`}>
                         {isCompleted(habit.id) ? (
                           <LucideCheckCircle size={24} color="white" />
                         ) : (
                           <LucideCircle size={24} color="#A1A1AA" />
                         )}
                      </View>
                      <View className="flex-1">
                        <Typography 
                          variant="h3" 
                          className={`mb-1 ${isCompleted(habit.id) ? 'text-emerald-600 dark:text-emerald-400 line-through opacity-70' : ''}`}
                          numberOfLines={1}
                          adjustsFontSizeToFit
                        >
                          {habit.title}
                        </Typography>
                        {habit.description && (
                          <Typography variant="small">
                            {habit.description}
                          </Typography>
                        )}
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => handleDeleteHabit(habit.id)} 
                      className="w-10 h-10 rounded-xl bg-red-500/10 items-center justify-center active:bg-red-500/20"
                    >
                      <LucideTrash2 size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </Card>
                </Animated.View>
              ))}
            </View>
          )}
        </ScrollView>

        <Modal
          visible={isModalVisible}
          animationType="slide"
          transparent={true}
        >
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-black/70 justify-end"
          >
            <View className="bg-background-light dark:bg-background-dark rounded-t-[32px] p-8 pb-12 border-t border-slate-200 dark:border-white/10">
              <View className="flex-row justify-between items-center mb-8">
                <Typography variant="h2">New Habit</Typography>
                <TouchableOpacity 
                  onPress={() => setIsModalVisible(false)} 
                  className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 items-center justify-center"
                >
                  <LucideX size={20} color="#71717A" />
                </TouchableOpacity>
              </View>

              <Input 
                label="Habit Name" 
                placeholder="e.g. Morning Meditation" 
                value={newHabit.title}
                onChangeText={t => setNewHabit({...newHabit, title: t})}
                containerClassName="mb-6"
              />
              <Input 
                label="Description (Optional)" 
                placeholder="e.g. 10 minutes of calm" 
                value={newHabit.description}
                onChangeText={t => setNewHabit({...newHabit, description: t})}
                containerClassName="mb-10"
              />

              <Button 
                title="Create Habit" 
                onPress={createHabit} 
                isLoading={isLoading}
                className="w-full shadow-sm"
              />
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { useUserStore } from '@/src/store/use-user-store';
import { sleepService } from '@/src/services/sleep.service';
import { LucideMoon, LucideHistory, LucideClock, LucidePlus, LucideTrash2 } from 'lucide-react-native';
import Animated, { FadeInDown, FadeOutDown, Layout } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export default function SleepScreen() {
  const { profile, sleepLogs } = useUserStore();
  const [latestLog, setLatestLog] = useState<any>(null);
  const [allLogs, setAllLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = useCallback(async () => {
    const userId = profile?.id || 'guest';
    try {
      const log = await sleepService.getLatestLog(userId);
      setLatestLog(log);
      const logs = await sleepService.getAllLogs(userId);
      setAllLogs(logs);
    } catch (error) {
      console.error('Failed to fetch sleep data:', error);
    }
  }, [profile?.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData, sleepLogs]);

  const addSimulatedSleep = async () => {
    const userId = profile?.id || 'guest';
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsLoading(true);
    try {
      const end = new Date();
      end.setHours(6, 0, 0, 0);
      const start = new Date(end);
      start.setHours(start.getHours() - 8);

      await sleepService.addLog(userId, start.toISOString(), end.toISOString());
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to log sleep.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteLog = async (logId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await sleepService.deleteLog(logId);
    } catch (error: any) {
      Alert.alert('Error', 'Failed to delete log.');
    }
  };

  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const minutes = mins % 60;
    return `${hours}h ${minutes}m`;
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 32, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-8">
          <Typography variant="h1" className="mb-2">Sleep Tracking</Typography>
          <Typography variant="body">
            Rest is the foundation of your total wellness.
          </Typography>
        </View>

        {latestLog ? (
          <Animated.View entering={FadeInDown.duration(600)} exiting={FadeOutDown.duration(300)}>
            <Card className="mb-10 p-6 border-violet-500/20 bg-violet-500/5">
              <View className="flex-row items-center justify-between mb-6">
                <View className="flex-row items-center">
                  <View className="w-12 h-12 rounded-xl bg-violet-500/20 items-center justify-center mr-3">
                    <LucideMoon size={24} color="#8B5CF6" />
                  </View>
                  <Typography variant="bodyLarge" className="text-violet-500 font-bold tracking-widest">
                    LAST NIGHT
                  </Typography>
                </View>
                <TouchableOpacity 
                  onPress={() => handleDeleteLog(latestLog.id)} 
                  className="w-10 h-10 rounded-xl bg-red-500/10 items-center justify-center active:bg-red-500/20"
                >
                   <LucideTrash2 size={18} color="#EF4444" />
                </TouchableOpacity>
              </View>
              
              <View className="mb-8">
                <Typography variant="display" className="text-600">
                  {formatDuration(latestLog.duration_minutes)}
                </Typography>
              </View>
              
              <View className="flex-row items-center bg-slate-900/5 dark:bg-white/5 rounded-2xl p-5">
                <View className="flex-1">
                  <Typography variant="small" className="font-bold mb-1">BEDTIME</Typography>
                  <Typography variant="bodyLarge" className="font-bold">
                    {new Date(latestLog.sleep_start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Typography>
                </View>
                <View className="w-[1px] h-10 bg-slate-200 dark:bg-white/10 mx-5" />
                <View className="flex-1">
                  <Typography variant="small" className="font-bold mb-1">WOKE UP</Typography>
                  <Typography variant="bodyLarge" className="font-bold">
                    {new Date(latestLog.sleep_end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Typography>
                </View>
              </View>
            </Card>
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInDown.duration(600)}>
            <Card className="items-center py-12 border-dashed border-2 border-slate-200 dark:border-white/10 bg-transparent shadow-none mb-10">
              <LucideMoon size={48} color="#71717A" className="mb-4 opacity-50" />
              <Typography variant="body" className="text-center mb-6">
                No sleep data recorded yet.
              </Typography>
              <TouchableOpacity 
                onPress={addSimulatedSleep}
                className="bg-violet-500 px-8 py-3 rounded-full"
                activeOpacity={0.8}
              >
                <Typography className="text-white font-bold text-base">Log Last Night</Typography>
              </TouchableOpacity>
            </Card>
          </Animated.View>
        )}

        <View className="mb-10">
          <View className="flex-row items-center mb-4">
            <LucideClock size={20} color="#71717A" className="mr-2" />
            <Typography variant="h3">Sleep Insights</Typography>
          </View>
          
          <Card className="flex-row items-center p-5">
            <View className="w-12 h-12 rounded-xl bg-violet-500/10 items-center justify-center mr-4">
              <LucideClock size={24} color="#8B5CF6" />
            </View>
            <View className="flex-1">
              <Typography variant="h3" className="mb-1">Consistency</Typography>
              <Typography variant="small">Your sleep schedule is stable. Great job!</Typography>
            </View>
          </Card>
        </View>

        {allLogs.length > 1 && (
          <View className="mb-10">
            <View className="flex-row items-center mb-4">
              <LucideHistory size={20} color="#71717A" className="mr-2" />
              <Typography variant="h3">Previous Logs</Typography>
            </View>
            <View className="gap-3">
              {allLogs.slice(1).map((log, index) => (
                <Animated.View 
                  key={log.id} 
                  entering={FadeInDown.delay(index * 50)} 
                  exiting={FadeOutDown.duration(300)}
                  layout={Layout.springify()}
                >
                  <Card className="flex-row items-center justify-between p-4 py-4" style={{ padding: 16 }}>
                    <View className="flex-row items-center flex-1 pr-4">
                      <View className="w-12 h-12 rounded-xl bg-violet-500/10 items-center justify-center mr-4">
                        <LucideMoon size={24} color="#8B5CF6" />
                      </View>
                      <View className="flex-1">
                        <Typography variant="h3" className="mb-1">{formatDuration(log.duration_minutes)}</Typography>
                        <Typography variant="small">
                          {new Date(log.sleep_start).toLocaleDateString()}
                        </Typography>
                      </View>
                    </View>
                    <TouchableOpacity 
                      onPress={() => handleDeleteLog(log.id)} 
                      className="w-10 h-10 rounded-xl bg-red-500/10 items-center justify-center active:bg-red-500/20 transition-colors"
                      activeOpacity={0.7}
                    >
                      <LucideTrash2 size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </Card>
                </Animated.View>
              ))}
            </View>
          </View>
        )}

        <TouchableOpacity 
          onPress={addSimulatedSleep}
          disabled={isLoading}
          className="flex-row items-center justify-center py-4 rounded-[24px] bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/10 mt-4"
          activeOpacity={0.8}
        >
          <LucidePlus size={24} color="#8B5CF6" className="mr-2" />
          <Typography className="text-violet-500 font-bold text-lg">New Sleep Entry</Typography>
        </TouchableOpacity>
        
      </ScrollView>
    </SafeAreaView>
  );
}

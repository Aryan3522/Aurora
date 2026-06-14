import React, { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { useUserStore } from '@/src/store/use-user-store';
import { hydrationService } from '@/src/services/hydration.service';
import { LucideDroplet, LucideHistory, LucideTrash2 } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, FadeInDown, FadeOutDown, Layout } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export default function HydrationScreen() {
  const { profile, hydrationLogs } = useUserStore();
  const [total, setTotal] = useState(0);
  const [history, setHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const dailyGoal = 2500; // ml
  const fillLevel = useSharedValue(0);

  const fetchData = useCallback(async () => {
    const userId = profile?.id || 'guest';
    try {
      const logs = await hydrationService.getDailyLogs(userId);
      const dayTotal = logs.reduce((sum: number, log: any) => sum + log.amount_ml, 0);
      setTotal(dayTotal);
      setHistory(logs.sort((a: any, b: any) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime()));
      fillLevel.value = withSpring(Math.min(dayTotal / dailyGoal, 1));
    } catch (error) {
      console.error('Failed to fetch hydration data:', error);
    }
  }, [profile?.id, fillLevel]);

  useEffect(() => {
    fetchData();
  }, [fetchData, hydrationLogs]);

  const addWater = async (amount: number) => {
    const userId = profile?.id || 'guest';
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsLoading(true);
    try {
      await hydrationService.addLog(userId, amount);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to log water intake.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteLog = async (logId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await hydrationService.deleteLog(logId);
    } catch (error: any) {
      Alert.alert('Error', 'Failed to delete log.');
    }
  };

  const bottleStyle = useAnimatedStyle(() => ({
    height: `${fillLevel.value * 100}%`,
  }));

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 32, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-10">
          <Typography variant="h1" className="mb-2">Hydration</Typography>
          <Typography variant="body">
            Stay refreshed and energized throughout the day.
          </Typography>
        </View>

        {/* Virtual Water Bottle */}
        <View className="items-center mb-12">
          <View style={styles.bottleOutline}>
            <Animated.View style={[styles.bottleFill, bottleStyle]} />
            <View className="absolute inset-0 items-center justify-center">
              <Typography variant="display" className="text-white">
                {Math.round((total / dailyGoal) * 100)}%
              </Typography>
              <Typography variant="bodyLarge" className="text-white mt-1">
                {total} <Typography variant="body" className="text-white/60">/ {dailyGoal} ml</Typography>
              </Typography>
            </View>
          </View>
          <View style={styles.bottleShadow} />
        </View>

        {/* Quick Add Actions */}
        <View className="mb-12">
          <Typography variant="h3" className="mb-4">Quick Add</Typography>
          <View className="flex-row justify-between gap-3">
            {[250, 500, 750].map(amount => (
              <TouchableOpacity 
                key={amount}
                onPress={() => addWater(amount)}
                className="flex-1 bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-[24px] items-center py-5 shadow-sm"
                activeOpacity={0.8}
                disabled={isLoading}
              >
                <View className={`w-12 h-12 rounded-[14px] items-center justify-center mb-3 ${amount === 500 ? 'bg-cyan-500' : 'bg-cyan-500/10'}`}>
                  <LucideDroplet size={24} color={amount === 500 ? 'white' : '#06B6D4'} />
                </View>
                <Typography variant="h3" className="mb-1">{amount}</Typography>
                <Typography variant="small">ml</Typography>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* History Section */}
        <View>
          <View className="flex-row items-center mb-4">
            <LucideHistory size={20} color="#71717A" className="mr-2" />
            <Typography variant="h3">Today&apos;s History</Typography>
          </View>
          
          {history.length === 0 ? (
            <Animated.View entering={FadeInDown.duration(400)}>
              <Card className="items-center py-10 border-dashed border-2 border-slate-200 dark:border-white/10 bg-transparent shadow-none">
                 <LucideDroplet size={32} color="#71717A" className="mb-3 opacity-50" />
                 <Typography variant="body" className="text-center">No entries today. Drink up!</Typography>
              </Card>
            </Animated.View>
          ) : (
            <View className="gap-3">
              {history.map((log, index) => (
                <Animated.View 
                  key={log.id} 
                  entering={FadeInDown.delay(index * 50)} 
                  exiting={FadeOutDown.duration(300)}
                  layout={Layout.springify()}
                >
                  <Card className="flex-row items-center justify-between p-4 py-4" style={{ padding: 16 }}>
                    <View className="flex-row items-center flex-1 pr-4">
                      <View className="w-12 h-12 rounded-xl bg-cyan-500/10 items-center justify-center mr-4">
                        <LucideDroplet size={24} color="#06B6D4" />
                      </View>
                      <View className="flex-1">
                        <Typography variant="h3" className="mb-1">{log.amount_ml} ml</Typography>
                        <Typography variant="small">
                          {new Date(log.logged_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
          )}
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bottleOutline: {
    width: 200,
    height: 320,
    borderWidth: 6,
    borderColor: '#18181B', // Dark theme border
    borderRadius: 60,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  bottleFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#06B6D4',
    opacity: 0.9,
  },
  bottleShadow: {
    width: 140,
    height: 16,
    backgroundColor: 'rgba(6, 182, 212, 0.2)',
    borderRadius: 50,
    marginTop: 24,
    // @ts-ignore
    boxShadow: '0 4px 24px rgba(6, 182, 212, 0.5)',
  },
});

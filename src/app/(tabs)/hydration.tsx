import React, { useState, useEffect } from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { useUserStore } from '@/src/store/use-user-store';
import { hydrationService } from '@/src/services/hydration.service';
import { LucideDroplet, LucidePlus, LucideHistory } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';

export default function HydrationScreen() {
  const { profile } = useUserStore();
  const [total, setTotal] = useState(0);
  const [history, setHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const dailyGoal = 2500; // ml
  const fillLevel = useSharedValue(0);

  const fetchData = async () => {
    if (!profile) return;
    try {
      const logs = await hydrationService.getDailyLogs(profile.auth_user_id);
      const dayTotal = logs.reduce((sum, log) => sum + log.amount_ml, 0);
      setTotal(dayTotal);
      setHistory(logs.sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime()));
      fillLevel.value = Math.min(dayTotal / dailyGoal, 1);
    } catch (error) {
      console.error('Failed to fetch hydration data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [profile]);

  const addWater = async (amount: number) => {
    if (!profile) return;
    setIsLoading(true);
    try {
      await hydrationService.addLog(profile.auth_user_id, amount);
      await fetchData();
    } catch (error) {
      Alert.alert('Error', 'Failed to log water intake.');
    } finally {
      setIsLoading(false);
    }
  };

  const bottleStyle = useAnimatedStyle(() => ({
    height: `${fillLevel.value * 100}%`,
  }));

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1 px-6 pt-4">
        <Typography variant="h1" className="mb-2">Hydration</Typography>
        <Typography variant="body" className="text-secondary-light dark:text-secondary-dark mb-8">
          Stay refreshed and energized today.
        </Typography>

        {/* Virtual Water Bottle */}
        <View className="items-center mb-10">
          <View className="w-48 h-80 border-4 border-secondary-light dark:border-secondary-dark rounded-[40px] overflow-hidden relative bg-white/50 dark:bg-black/20">
            <Animated.View 
              style={[bottleStyle]}
              className="absolute bottom-0 left-0 right-0 bg-hydration/80"
            />
            <View className="absolute inset-0 items-center justify-center">
              <Typography variant="display" className="text-primary-light dark:text-primary-dark">
                {Math.round((total / dailyGoal) * 100)}%
              </Typography>
              <Typography variant="caption" className="text-secondary-light dark:text-secondary-dark">
                {total} / {dailyGoal} ml
              </Typography>
            </View>
          </View>
        </View>

        {/* Quick Add Actions */}
        <View className="flex-row justify-between gap-x-4 mb-10">
          {[250, 500, 750].map(amount => (
            <TouchableOpacity 
              key={amount}
              onPress={() => addWater(amount)}
              className="flex-1 bg-surface-light dark:bg-surface-dark p-4 rounded-lg items-center shadow-sm"
            >
              <LucideDroplet size={24} color="#06B6D4" className="mb-2" />
              <Typography variant="body" className="font-bold">{amount}</Typography>
              <Typography variant="small" className="text-secondary-light dark:text-secondary-dark">ml</Typography>
            </TouchableOpacity>
          ))}
        </View>

        {/* History Section */}
        <View className="mb-10">
          <View className="flex-row items-center mb-4">
            <LucideHistory size={20} color="#64748B" className="mr-2" />
            <Typography variant="h2">Today&apos;s History</Typography>
          </View>
          
          {history.length === 0 ? (
            <Card className="p-6 items-center">
               <Typography className="text-secondary-light dark:text-secondary-dark">No entries today. Drink up!</Typography>
            </Card>
          ) : (
            <View className="gap-y-3">
              {history.map(log => (
                <Card key={log.id} className="p-4 flex-row justify-between items-center">
                  <View>
                    <Typography variant="bodyLarge" className="font-bold">{log.amount_ml} ml</Typography>
                    <Typography variant="small" className="text-secondary-light dark:text-secondary-dark">
                      {new Date(log.logged_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                  </View>
                  <View className="w-10 h-10 rounded-full bg-hydration/10 items-center justify-center">
                     <LucideDroplet size={18} color="#06B6D4" />
                  </View>
                </Card>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

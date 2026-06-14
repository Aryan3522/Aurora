import React, { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { useUserStore } from '@/src/store/use-user-store';
import { nutritionService } from '@/src/services/nutrition.service';
import { LucidePlus, LucideX, LucideHistory, LucideUtensils, LucideTrash2 } from 'lucide-react-native';
import Animated, { FadeInDown, FadeOutDown, Layout } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export default function NutritionScreen() {
  const { profile, nutritionLogs } = useUserStore();
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  const [logs, setLogs] = useState<any[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [newMeal, setNewMeal] = useState({ 
    name: '', 
    type: 'breakfast', 
    calories: '', 
    protein: '', 
    carbs: '', 
    fat: '' 
  });

  const fetchData = useCallback(async () => {
    const userId = profile?.id || 'guest';
    try {
      const data = await nutritionService.getDailyTotals(userId);
      setTotals(data);
      const dailyLogs = await nutritionService.getDailyLogs(userId);
      setLogs(dailyLogs.sort((a: any, b: any) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime()));
    } catch (error) {
      console.error('Failed to fetch nutrition data:', error);
    }
  }, [profile?.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData, nutritionLogs]);

  const handleAddMeal = async () => {
    if (!newMeal.name || !newMeal.calories) return;
    const userId = profile?.id || 'guest';
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsLoading(true);
    try {
      await nutritionService.addLog(userId, {
        meal_name: newMeal.name,
        meal_type: newMeal.type,
        calories: parseInt(newMeal.calories),
        protein: parseInt(newMeal.protein) || 0,
        carbohydrates: parseInt(newMeal.carbs) || 0,
        fat: parseInt(newMeal.fat) || 0,
      });
      setIsModalVisible(false);
      setNewMeal({ name: '', type: 'breakfast', calories: '', protein: '', carbs: '', fat: '' });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to log meal.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteLog = async (logId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await nutritionService.deleteLog(logId);
    } catch (error: any) {
      Alert.alert('Error', 'Failed to delete log.');
    }
  };

  const MacroStat = ({ label, value, unit, colorClass, bgClass }: any) => (
    <View className={`flex-1 rounded-[20px] p-4 items-center justify-center ${bgClass}`}>
      <Typography variant="small" className="font-bold mb-2 opacity-80">{label}</Typography>
      <Typography variant="h2" className={`${colorClass} tracking-tight`}>{value}</Typography>
      <Typography variant="small" className={`mt-1 opacity-70 ${colorClass}`}>{unit}</Typography>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 32, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-8">
          <Typography variant="h1" className="mb-2">Nutrition</Typography>
          <Typography variant="body">
            Fuel your body for optimal performance.
          </Typography>
        </View>

        <Card className="mb-8 items-center py-10 bg-amber-500/5 border-amber-500/20">
          <View className="w-16 h-16 rounded-[20px] bg-amber-500/10 items-center justify-center mb-4">
            <LucideUtensils size={32} color="#F59E0B" />
          </View>
          <Typography variant="displayMedium" className="text-amber-500 tracking-tighter">
            {totals.calories}
          </Typography>
          <Typography variant="bodyLarge" className="text-amber-500/80 font-bold mt-1">
            kcal consumed today
          </Typography>
        </Card>

        <View className="flex-row gap-3 mb-10">
          <MacroStat 
            label="PROTEIN" 
            value={totals.protein} 
            unit="g" 
            colorClass="text-rose-500" 
            bgClass="bg-rose-500/5 border border-rose-500/10" 
          />
          <MacroStat 
            label="CARBS" 
            value={totals.carbs} 
            unit="g" 
            colorClass="text-blue-500" 
            bgClass="bg-blue-500/5 border border-blue-500/10" 
          />
          <MacroStat 
            label="FAT" 
            value={totals.fat} 
            unit="g" 
            colorClass="text-emerald-500" 
            bgClass="bg-emerald-500/5 border border-emerald-500/10" 
          />
        </View>

        <TouchableOpacity 
          onPress={() => setIsModalVisible(true)}
          className="flex-row items-center justify-center py-4 rounded-[24px] bg-amber-500 shadow-sm mb-12"
          activeOpacity={0.8}
        >
          <LucidePlus size={24} color="white" className="mr-2" />
          <Typography className="text-white font-bold text-lg">Log a Meal</Typography>
        </TouchableOpacity>

        <View>
          <View className="flex-row items-center mb-4">
            <LucideHistory size={20} color="#71717A" className="mr-2" />
            <Typography variant="h3">Today&apos;s History</Typography>
          </View>
          
          {logs.length === 0 ? (
            <Animated.View entering={FadeInDown.duration(400)}>
              <Card className="items-center py-10 border-dashed border-2 border-slate-200 dark:border-white/10 bg-transparent shadow-none">
                 <LucideUtensils size={32} color="#71717A" className="mb-3 opacity-50" />
                 <Typography variant="body" className="text-center">No meals logged today yet.</Typography>
              </Card>
            </Animated.View>
          ) : (
            <View className="gap-3">
              {logs.map((log, index) => (
                <Animated.View 
                  key={log.id} 
                  entering={FadeInDown.delay(index * 50)} 
                  exiting={FadeOutDown.duration(300)}
                  layout={Layout.springify()}
                >
                  <Card className="flex-row items-center justify-between p-4 py-4" style={{ padding: 16 }}>
                    <View className="flex-row items-center flex-1 pr-4">
                      <View className="w-12 h-12 rounded-xl bg-amber-500/10 items-center justify-center mr-4">
                        <LucideUtensils size={24} color="#F59E0B" />
                      </View>
                      <View className="flex-1">
                        <Typography variant="h3" className="mb-1">{log.meal_name}</Typography>
                        <Typography variant="small">
                          {log.calories} kcal • {new Date(log.logged_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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

        <Modal visible={isModalVisible} animationType="slide" transparent={true}>
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-black/70 justify-end"
          >
            <View className="bg-background-light dark:bg-background-dark rounded-t-[32px] p-8 pb-12 border-t border-slate-200 dark:border-white/10 max-h-[85%]">
              <ScrollView showsVerticalScrollIndicator={false}>
                <View className="flex-row justify-between items-center mb-8">
                  <Typography variant="h2">Log Meal</Typography>
                  <TouchableOpacity 
                    onPress={() => setIsModalVisible(false)} 
                    className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 items-center justify-center"
                  >
                    <LucideX size={20} color="#71717A" />
                  </TouchableOpacity>
                </View>

                <Input 
                  label="Meal Name" 
                  placeholder="e.g. Grilled Chicken Salad" 
                  value={newMeal.name}
                  onChangeText={t => setNewMeal({...newMeal, name: t})}
                  containerClassName="mb-5"
                />
                
                <Input 
                  label="Calories (kcal)" 
                  placeholder="0" 
                  keyboardType="numeric"
                  value={newMeal.calories}
                  onChangeText={t => setNewMeal({...newMeal, calories: t})}
                  containerClassName="mb-5"
                />

                <View className="flex-row gap-4 mb-8">
                  <Input 
                    label="Protein (g)" 
                    placeholder="0" 
                    keyboardType="numeric"
                    value={newMeal.protein}
                    onChangeText={t => setNewMeal({...newMeal, protein: t})}
                    containerClassName="flex-1"
                  />
                  <Input 
                    label="Carbs (g)" 
                    placeholder="0" 
                    keyboardType="numeric"
                    value={newMeal.carbs}
                    onChangeText={t => setNewMeal({...newMeal, carbs: t})}
                    containerClassName="flex-1"
                  />
                  <Input 
                    label="Fat (g)" 
                    placeholder="0" 
                    keyboardType="numeric"
                    value={newMeal.fat}
                    onChangeText={t => setNewMeal({...newMeal, fat: t})}
                    containerClassName="flex-1"
                  />
                </View>

                <Button 
                  title="Save Meal" 
                  onPress={handleAddMeal} 
                  isLoading={isLoading}
                  className="w-full shadow-sm bg-amber-500"
                />
              </ScrollView>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

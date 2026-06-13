import React, { useEffect, useState, useCallback } from 'react';
import { View, ScrollView, RefreshControl, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { LucideDroplet, LucideMoon, LucideCheckCircle, LucideUtensils, LucideFlame, LucideSun, LucideCloudRain } from 'lucide-react-native';

import { Typography } from '@/src/components/ui/typography';
import { useUserStore } from '@/src/store/use-user-store';
import { hydrationService } from '@/src/services/hydration.service';
import { sleepService } from '@/src/services/sleep.service';
import { habitService } from '@/src/services/habit.service';
import { nutritionService } from '@/src/services/nutrition.service';

// Dashboard Components
import { HealthOverviewRing } from '@/src/components/dashboard/HealthOverviewRing';
import { AuroraInsightCard } from '@/src/components/dashboard/AuroraInsightCard';
import { DashboardMetricCard } from '@/src/components/dashboard/DashboardMetricCard';
import { VoiceCompanionFAB } from '@/src/components/dashboard/VoiceCompanionFAB';

export default function DashboardScreen() {
  const { profile } = useUserStore();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  
  const [data, setData] = useState({
    hydration: 0,
    sleep: null as any,
    habits: [] as any[],
    nutrition: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    streak: 0
  });

  const fetchData = async () => {
    if (!profile) return;
    try {
      const [hyd, slp, hbt, nut] = await Promise.all([
        hydrationService.getDailyTotal(profile.auth_user_id),
        sleepService.getLatestLog(profile.auth_user_id),
        habitService.getHabits(profile.auth_user_id),
        nutritionService.getDailyTotals(profile.auth_user_id)
      ]);

      setData({
        hydration: hyd,
        sleep: slp,
        habits: hbt,
        nutrition: nut,
        streak: 12 // Placeholder premium streak
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData().finally(() => setRefreshing(false));
  }, [profile]);

  useEffect(() => {
    fetchData();
  }, [profile]);

  // Calculations for Ring
  const hydrationGoal = 2500;
  const hydrationPercent = Math.min((data.hydration / hydrationGoal) * 100, 100);
  
  const sleepHours = data.sleep?.duration_minutes ? (data.sleep.duration_minutes / 60) : 0;
  const sleepPercent = Math.min((sleepHours / 8) * 100, 100);
  
  const completedHabits = data.habits.filter(h => h.completed).length;
  const habitPercent = data.habits.length > 0 ? (completedHabits / data.habits.length) * 100 : 0;
  
  const wellnessScore = Math.round((hydrationPercent + sleepPercent + habitPercent) / 3) || 78;

  // Time context logic
  const hour = new Date().getHours();
  const isMorning = hour >= 5 && hour < 12;
  const TimeIcon = isMorning ? LucideSun : LucideCloudRain;
  const greeting = isMorning ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#09090B" />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            tintColor="#6366F1"
            colors={['#6366F1']}
          />
        }
      >
        <Animated.View entering={FadeIn.duration(800).delay(100)}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <View style={styles.greetingRow}>
                <TimeIcon size={16} color="#A1A1AA" style={{ marginRight: 6 }} />
                <Typography variant="small" style={styles.greetingText}>
                  {greeting},
                </Typography>
              </View>
              <Typography style={styles.nameText}>
                {profile?.name || 'Aurora User'}
              </Typography>
            </View>
            <TouchableOpacity style={styles.streakBadge}>
              <LucideFlame size={16} color="#F59E0B" />
              <Typography variant="small" style={styles.streakText}>
                {data.streak}
              </Typography>
            </TouchableOpacity>
          </View>

          {/* Hero Insight Card */}
          <AuroraInsightCard insight="Your hydration consistency has improved 12% this week. Keep it up!" />
        </Animated.View>

        {/* Health Overview Ring */}
        <Animated.View entering={SlideInDown.duration(800).springify()} style={styles.ringContainer}>
          <HealthOverviewRing 
            score={wellnessScore}
            hydrationPercent={hydrationPercent}
            sleepPercent={sleepPercent}
            habitPercent={habitPercent}
            nutritionPercent={65} // Placeholder
          />
        </Animated.View>

        {/* Metrics Grid */}
        <Animated.View entering={SlideInDown.duration(800).delay(200).springify()}>
          <View style={styles.grid}>
            <DashboardMetricCard
              title="Hydration"
              value={data.hydration}
              unit="ml"
              icon={LucideDroplet}
              color="#06B6D4"
              subtitle={`${Math.round(hydrationPercent)}% of daily goal`}
              onPress={() => router.push('/(tabs)/hydration')}
            />
            <DashboardMetricCard
              title="Sleep"
              value={sleepHours > 0 ? sleepHours.toFixed(1) : '--'}
              unit="hrs"
              icon={LucideMoon}
              color="#8B5CF6"
              subtitle={data.sleep?.quality ? `${data.sleep.quality} quality` : 'No data yet'}
              onPress={() => router.push('/(tabs)/sleep' as any)}
            />
            <DashboardMetricCard
              title="Habits"
              value={completedHabits}
              unit={`/ ${data.habits.length}`}
              icon={LucideCheckCircle}
              color="#10B981"
              subtitle="Completed today"
              onPress={() => router.push('/(tabs)/habits')}
            />
            <DashboardMetricCard
              title="Nutrition"
              value={data.nutrition.calories}
              unit="kcal"
              icon={LucideUtensils}
              color="#F59E0B"
              subtitle="Logged today"
              onPress={() => router.push('/(tabs)/more')}
            />
          </View>
        </Animated.View>

        {/* Quick Actions / Focus */}
        <Animated.View entering={SlideInDown.duration(800).delay(300).springify()} style={{ marginTop: 32 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <Typography variant="h3" style={{ color: '#F8FAFC' }}>Quick Actions</Typography>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            <TouchableOpacity style={styles.actionChip}>
              <LucideDroplet size={16} color="#06B6D4" />
              <Typography variant="small" style={styles.actionChipText}>Log Water</Typography>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionChip}>
              <LucideMoon size={16} color="#8B5CF6" />
              <Typography variant="small" style={styles.actionChipText}>Add Sleep</Typography>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionChip}>
              <LucideUtensils size={16} color="#F59E0B" />
              <Typography variant="small" style={styles.actionChipText}>Log Meal</Typography>
            </TouchableOpacity>
          </ScrollView>
        </Animated.View>

        {/* Bottom Padding for FAB */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Persistent Voice Companion */}
      <VoiceCompanionFAB />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B', // Deep dark mode background
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  greetingText: {
    color: '#A1A1AA',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  nameText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.5,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)',
  },
  streakText: {
    color: '#FBBF24',
    fontWeight: '700',
    marginLeft: 6,
  },
  ringContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  actionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionChipText: {
    color: '#F8FAFC',
    fontWeight: '600',
    marginLeft: 8,
  },
});

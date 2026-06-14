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
import { insightService } from '@/src/services/insight.service';

// Dashboard Components
import { HealthOverviewRing } from '@/src/components/dashboard/HealthOverviewRing';
import { AuroraInsightCard } from '@/src/components/dashboard/AuroraInsightCard';
import { DashboardMetricCard } from '@/src/components/dashboard/DashboardMetricCard';
import { VoiceCompanionFAB } from '@/src/components/dashboard/VoiceCompanionFAB';

export default function DashboardScreen() {
  const { profile, hydrationLogs, sleepLogs, habits, habitLogs, nutritionLogs } = useUserStore();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  
  const [data, setData] = useState({
    hydration: 0,
    sleep: null as any,
    habits: [] as any[],
    habitLogs: [] as any[],
    nutrition: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    streak: 0,
    insight: "Your personalized health insight will appear here."
  });

  const fetchData = useCallback(async () => {
    const userId = profile?.id || 'guest';
    try {
      const [h, s, hb, hl, n, ins] = await Promise.all([
        hydrationService.getDailyTotal(userId),
        sleepService.getLatestLog(userId),
        habitService.getHabits(userId),
        habitService.getDailyLogs(userId),
        nutritionService.getDailyTotals(userId),
        insightService.getDailyInsight(userId)
      ]);

      const getLocalDateStr = (d: Date) => {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

      const uniqueDates = new Set([
        ...hydrationLogs.map(l => l.logged_at ? getLocalDateStr(new Date(l.logged_at)) : ''),
        ...sleepLogs.map(l => l.logged_at ? getLocalDateStr(new Date(l.logged_at)) : ''),
        ...habitLogs.filter(l => l.status === 'completed').map(l => l.logged_at ? getLocalDateStr(new Date(l.logged_at)) : ''),
        ...nutritionLogs.map(l => l.logged_at ? getLocalDateStr(new Date(l.logged_at)) : '')
      ].filter(Boolean));

      let computedStreak = 0;
      const today = new Date();
      const todayStr = getLocalDateStr(today);

      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = getLocalDateStr(yesterday);

      let checkDate: Date | null = new Date();

      if (uniqueDates.has(todayStr)) {
        checkDate = today;
      } else if (uniqueDates.has(yesterdayStr)) {
        checkDate = yesterday;
      } else {
        checkDate = null; 
      }

      if (checkDate) {
        while (true) {
          const checkStr = getLocalDateStr(checkDate);
          if (uniqueDates.has(checkStr)) {
            computedStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }
      }

      setData({
        hydration: h,
        sleep: s,
        habits: hb,
        habitLogs: hl,
        nutrition: n,
        streak: computedStreak,
        insight: ins
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  }, [profile?.id, hydrationLogs, sleepLogs, habitLogs, nutritionLogs]);

  // Re-fetch when any local logs change
  useEffect(() => {
    fetchData();
  }, [fetchData, hydrationLogs, sleepLogs, habits, habitLogs, nutritionLogs]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData().finally(() => setRefreshing(false));
  }, [fetchData]);

  // Calculations for Ring
  const hydrationGoal = 2500;
  const hydrationPercent = Math.min((data.hydration / hydrationGoal) * 100, 100);
  
  const sleepHours = data.sleep?.duration_minutes ? (data.sleep.duration_minutes / 60) : 0;
  const sleepPercent = Math.min((sleepHours / 8) * 100, 100);
  
  const today = new Date().toISOString().split('T')[0];
  const completedHabits = data.habitLogs.filter(l => l.status === 'completed' && l.logged_at.startsWith(today)).length;
  const habitPercent = data.habits.length > 0 ? (completedHabits / data.habits.length) * 100 : 0;
  
  const wellnessScore = Math.round((hydrationPercent + sleepPercent + habitPercent) / 3) || 78;

  // Time context logic
  const hours = new Date().getHours();
  let greeting = "Good Morning";
  let TimeIcon = LucideSun;
  
  if (hours >= 12 && hours < 17) {
    greeting = "Good Afternoon";
    TimeIcon = LucideSun;
  } else if (hours >= 17 && hours < 21) {
    greeting = "Good Evening";
    TimeIcon = LucideCloudRain;
  } else if (hours >= 21 || hours < 5) {
    greeting = "Rest Well";
    TimeIcon = LucideMoon;
  }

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
        <Animated.View entering={FadeIn.duration(800).delay(100)} style={styles.topSection}>
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flex: 1, marginRight: 16 }}>
              <View style={styles.greetingRow}>
                <TimeIcon size={16} color="#6366F1" style={{ marginRight: 6 }} />
                <Typography variant="small" style={styles.greetingText} numberOfLines={1}>
                  {greeting}
                </Typography>
              </View>
              <Typography 
                style={styles.nameText} 
                numberOfLines={1} 
                adjustsFontSizeToFit
                minimumFontScale={0.6}
              >
                {profile?.name || 'Friend'}
              </Typography>
            </View>
            <TouchableOpacity style={styles.streakBadge} activeOpacity={0.8}>
              <LucideFlame size={18} color="#F59E0B" />
              <Typography variant="body" style={styles.streakText}>
                {data.streak}
              </Typography>
            </TouchableOpacity>
          </View>

          {/* Hero Insight Card */}
          <AuroraInsightCard insight={data.insight} />
        </Animated.View>

        {/* Health Overview Ring */}
        <Animated.View entering={SlideInDown.duration(800).springify()} style={styles.ringSection}>
          <HealthOverviewRing 
            score={wellnessScore}
            hydrationPercent={hydrationPercent}
            sleepPercent={sleepPercent}
            habitPercent={habitPercent}
            nutritionPercent={65} // Placeholder
          />
        </Animated.View>

        {/* Metrics Grid */}
        <View style={styles.sectionHeader}>
          <Typography variant="h3" style={styles.sectionTitle}>Daily Overview</Typography>
        </View>
        
        <Animated.View entering={SlideInDown.duration(800).delay(200).springify()}>
          <View style={styles.grid}>
            <DashboardMetricCard
              title="Hydration"
              value={data.hydration}
              unit="ml"
              icon={LucideDroplet}
              color="#06B6D4"
              subtitle={`${Math.round(hydrationPercent)}% of goal`}
              onPress={() => router.push('/(tabs)/hydration')}
            />
            <DashboardMetricCard
              title="Sleep"
              value={sleepHours > 0 ? sleepHours.toFixed(1) : '--'}
              unit="hrs"
              icon={LucideMoon}
              color="#8B5CF6"
              subtitle={data.sleep?.quality ? `${data.sleep.quality} quality` : 'No data'}
              onPress={() => router.push('/(tabs)/sleep')}
            />
            <DashboardMetricCard
              title="Habits"
              value={completedHabits}
              unit={`/ ${data.habits.length}`}
              icon={LucideCheckCircle}
              color="#10B981"
              subtitle="Done today"
              onPress={() => router.push('/(tabs)/habits')}
            />
            <DashboardMetricCard
              title="Nutrition"
              value={data.nutrition.calories}
              unit="kcal"
              icon={LucideUtensils}
              color="#F59E0B"
              subtitle="Logged"
              onPress={() => router.push('/(tabs)/nutrition')}
            />
          </View>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={SlideInDown.duration(800).delay(300).springify()} style={styles.actionsSection}>
          <View style={styles.sectionHeader}>
            <Typography variant="h3" style={styles.sectionTitle}>Quick Actions</Typography>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.actionsRow}>
            <TouchableOpacity style={styles.actionChip} onPress={() => router.push('/(tabs)/hydration')}>
              <LucideDroplet size={16} color="#06B6D4" />
              <Typography variant="small" style={styles.actionChipText}>Log Water</Typography>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionChip} onPress={() => router.push('/(tabs)/sleep')}>
              <LucideMoon size={16} color="#8B5CF6" />
              <Typography variant="small" style={styles.actionChipText}>Add Sleep</Typography>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionChip} onPress={() => router.push('/(tabs)/nutrition')}>
              <LucideUtensils size={16} color="#F59E0B" />
              <Typography variant="small" style={styles.actionChipText}>Log Meal</Typography>
            </TouchableOpacity>
          </ScrollView>
        </Animated.View>

        <View style={{ height: 140 }} />
      </ScrollView>

      <VoiceCompanionFAB />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  topSection: {
    marginBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  greetingText: {
    color: '#A1A1AA',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontWeight: '700',
  },
  nameText: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.25)',
  },
  streakText: {
    color: '#FBBF24',
    fontWeight: '800',
    marginLeft: 8,
    fontSize: 18,
  },
  ringSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    marginBottom: 40,
  },
  actionsSection: {
    marginTop: 8,
  },
  actionsRow: {
    gap: 12,
    paddingRight: 24,
  },
  actionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionChipText: {
    color: '#F8FAFC',
    fontWeight: '700',
    marginLeft: 10,
  },
});

import React, { useState } from 'react';
import { View, SafeAreaView, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/button';
import { Typography } from '@/src/components/ui/typography';
import { Input } from '@/src/components/ui/input';
import { profileService } from '@/src/services/profile.service';
import { useAuthStore } from '@/src/store/use-auth-store';
import { useUserStore } from '@/src/store/use-user-store';

export default function OnboardingScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { setProfile, setOnboardingSkippedAt } = useUserStore();
  
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    activityLevel: 'moderate',
    goals: [] as string[],
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSkip = () => {
    setOnboardingSkippedAt(Date.now());
    router.replace('/(tabs)');
  };

  const handleCompleteOnboarding = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Required Field', 'Please enter your name.');
      setStep(1);
      return;
    }

    setIsLoading(true);
    try {
      // All data stays in the device only (Local-First Pivot)
      const profile = await profileService.createProfile({
        auth_user_id: user?.id || 'local-user',
        name: formData.name.trim(),
        age: parseInt(formData.age) || 25,
        gender: formData.gender || 'Not specified',
        height_cm: parseInt(formData.height) || 170,
        weight_kg: parseInt(formData.weight) || 70,
        activity_level: formData.activityLevel,
      });

      await profileService.saveGoals(profile.id, formData.goals);
      await profileService.savePreferences(profile.id, {
        hydration_reminders: true,
        sleep_reminders: true,
        habit_reminders: true,
        daily_insights: true,
      });

      setProfile(profile);
      router.replace('/(tabs)');
    } catch {
      Alert.alert('Setup Failed', 'An unexpected error occurred while saving your local profile.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal) 
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View style={styles.formGap}>
            <Typography variant="h1">Tell us about yourself</Typography>
            <Typography variant="body" style={styles.subtitle}>
              We&apos;ll use this to personalize your hydration and nutrition targets.
            </Typography>
            <Input 
              label="What's your name?" 
              placeholder="Your name" 
              value={formData.name} 
              onChangeText={t => setFormData({...formData, name: t})} 
            />
            <Input 
              label="How old are you?" 
              placeholder="Age" 
              keyboardType="numeric"
              value={formData.age} 
              onChangeText={t => setFormData({...formData, age: t})} 
            />
            <Typography variant="body" style={styles.label}>Gender</Typography>
            <View style={styles.chipRow}>
              {['Male', 'Female', 'Non-binary', 'Other'].map((gender) => (
                <TouchableOpacity 
                  key={gender}
                  onPress={() => setFormData({...formData, gender})}
                  style={[
                    styles.chip,
                    formData.gender === gender ? styles.chipActive : styles.chipInactive
                  ]}
                >
                  <Typography style={[
                    styles.chipText,
                    formData.gender === gender ? styles.chipTextActive : {}
                  ]}>
                    {gender}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      case 2:
        return (
          <View style={styles.formGap}>
            <Typography variant="h1">Physical Metrics</Typography>
            <Typography variant="body" style={styles.subtitle}>
              Accuracy helps Aurora provide better recommendations.
            </Typography>
            <Input 
              label="Height (cm)" 
              placeholder="170" 
              keyboardType="numeric"
              value={formData.height} 
              onChangeText={t => setFormData({...formData, height: t})} 
            />
            <Input 
              label="Weight (kg)" 
              placeholder="70" 
              keyboardType="numeric"
              value={formData.weight} 
              onChangeText={t => setFormData({...formData, weight: t})} 
            />
            <Typography variant="body" style={styles.label}>Activity Level</Typography>
            <View style={styles.chipRow}>
              {['sedentary', 'moderate', 'active', 'very_active'].map((level) => (
                <TouchableOpacity 
                  key={level}
                  onPress={() => setFormData({...formData, activityLevel: level})}
                  style={[
                    styles.chip,
                    formData.activityLevel === level ? styles.chipActive : styles.chipInactive
                  ]}
                >
                  <Typography style={[
                    styles.chipText,
                    formData.activityLevel === level ? styles.chipTextActive : {}
                  ]}>
                    {level.replace('_', ' ').toUpperCase()}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      case 3:
        const GOALS = [
          { id: 'improve_hydration', label: 'Stay Hydrated' },
          { id: 'sleep_better', label: 'Better Sleep' },
          { id: 'build_habits', label: 'Build Consistency' },
          { id: 'eat_healthier', label: 'Eat Healthy' },
          { id: 'improve_energy', label: 'More Energy' },
        ];
        return (
          <View style={styles.formGap}>
            <Typography variant="h1">Your Health Goals</Typography>
            <Typography variant="body" style={styles.subtitle}>
              Select what you&apos;d like to focus on with Aurora.
            </Typography>
            <View style={styles.goalList}>
              {GOALS.map((goal) => (
                <TouchableOpacity 
                  key={goal.id}
                  onPress={() => toggleGoal(goal.id)}
                  style={[
                    styles.goalCard,
                    formData.goals.includes(goal.id) ? styles.goalCardActive : styles.goalCardInactive
                  ]}
                >
                  <Typography 
                    variant="bodyLarge" 
                    style={[
                      { flex: 1, marginRight: 8 },
                      formData.goals.includes(goal.id) ? styles.goalTextActive : {}
                    ]}
                  >
                    {goal.label}
                  </Typography>
                  {formData.goals.includes(goal.id) && (
                     <View style={styles.checkIcon}>
                        <Typography style={styles.checkText}>✓</Typography>
                     </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainWrapper}>
        {/* Progress Indicator */}
        <View style={styles.progressRow}>
          {[1, 2, 3].map((i) => (
            <View 
              key={i} 
              style={[
                styles.progressBar,
                { backgroundColor: i <= step ? '#3B82F6' : '#27272A' }
              ]} 
            />
          ))}
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {renderStep()}
        </ScrollView>

        <View style={styles.footer}>
          {step === 1 ? (
            <Button 
              title="Skip for later" 
              variant="ghost" 
              onPress={handleSkip}
              className="flex-1"
            />
          ) : (
            <Button 
              title="Back" 
              variant="secondary" 
              onPress={prevStep}
              className="flex-1"
            />
          )}
          <Button 
            title={step === 3 ? "Complete" : "Next"} 
            onPress={step === 3 ? handleCompleteOnboarding : nextStep}
            isLoading={isLoading}
            className="flex-1"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  mainWrapper: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 40,
    paddingBottom: 24,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 48,
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  formGap: {
    gap: 16,
  },
  subtitle: {
    color: '#A1A1AA',
    marginBottom: 24,
  },
  label: {
    marginTop: 8,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  chipInactive: {
    borderColor: '#27272A',
    backgroundColor: '#18181B',
  },
  chipText: {
    color: '#71717A',
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  goalList: {
    gap: 12,
  },
  goalCard: {
    padding: 24,
    borderRadius: 24,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goalCardActive: {
    borderColor: '#3B82F6',
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
  },
  goalCardInactive: {
    borderColor: '#27272A',
    backgroundColor: '#18181B',
  },
  goalTextActive: {
    color: '#3B82F6',
    fontWeight: '700',
  },
  checkIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '800',
  },
  footer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 24,
  },
});

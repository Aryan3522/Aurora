import React, { useState } from 'react';
import { View, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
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
  const { setProfile } = useUserStore();
  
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

  const handleCompleteOnboarding = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      // 1. Create Profile
      const profile = await profileService.createProfile({
        auth_user_id: user.id,
        name: formData.name,
        age: parseInt(formData.age),
        gender: formData.gender,
        height_cm: parseInt(formData.height),
        weight_kg: parseInt(formData.weight),
        activity_level: formData.activityLevel,
      });

      // 2. Save Goals
      await profileService.saveGoals(profile.id, formData.goals);

      // 3. Save Default Preferences
      await profileService.savePreferences(profile.id, {
        hydration_reminders: true,
        sleep_reminders: true,
        habit_reminders: true,
        daily_insights: true,
      });

      setProfile(profile);
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to save profile. Please try again.');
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
          <View className="gap-y-4">
            <Typography variant="h1">Tell us about yourself</Typography>
            <Typography variant="body" className="text-secondary-light dark:text-secondary-dark mb-4">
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
            <Input 
              label="Gender" 
              placeholder="e.g. Female, Male, Other" 
              value={formData.gender} 
              onChangeText={t => setFormData({...formData, gender: t})} 
            />
          </View>
        );
      case 2:
        return (
          <View className="gap-y-4">
            <Typography variant="h1">Physical Metrics</Typography>
            <Typography variant="body" className="text-secondary-light dark:text-secondary-dark mb-4">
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
            <Typography variant="label" className="mt-2">Activity Level</Typography>
            <View className="flex-row flex-wrap gap-2">
              {['sedentary', 'moderate', 'active', 'very_active'].map((level) => (
                <TouchableOpacity 
                  key={level}
                  onPress={() => setFormData({...formData, activityLevel: level})}
                  className={`px-4 py-3 rounded-md border ${formData.activityLevel === level ? 'bg-primary border-primary' : 'border-secondary-light dark:border-secondary-dark'}`}
                >
                  <Typography className={formData.activityLevel === level ? 'text-white font-bold' : ''}>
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
          <View className="gap-y-4">
            <Typography variant="h1">Your Health Goals</Typography>
            <Typography variant="body" className="text-secondary-light dark:text-secondary-dark mb-4">
              Select what you&apos;d like to focus on with Aurora.
            </Typography>
            <View className="gap-y-3">
              {GOALS.map((goal) => (
                <TouchableOpacity 
                  key={goal.id}
                  onPress={() => toggleGoal(goal.id)}
                  className={`p-5 rounded-lg border-2 flex-row items-center justify-between ${formData.goals.includes(goal.id) ? 'border-primary bg-primary/5' : 'border-secondary-light dark:border-secondary-dark'}`}
                >
                  <Typography variant="bodyLarge" className={formData.goals.includes(goal.id) ? 'text-primary font-bold' : ''}>
                    {goal.label}
                  </Typography>
                  {formData.goals.includes(goal.id) && (
                     <View className="w-6 h-6 rounded-full bg-primary items-center justify-center">
                        <Typography className="text-white text-[10px]">✓</Typography>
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
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-1 px-8 py-6">
        {/* Progress Indicator */}
        <View className="flex-row gap-x-2 mb-8">
          {[1, 2, 3].map((i) => (
            <View 
              key={i} 
              className={`flex-1 h-1.5 rounded-full ${i <= step ? 'bg-primary' : 'bg-secondary-light dark:bg-secondary-dark'}`} 
            />
          ))}
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {renderStep()}
        </ScrollView>

        <View className="flex-row gap-x-4 mt-6">
          {step > 1 && (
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

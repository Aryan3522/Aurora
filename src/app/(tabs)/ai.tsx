import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { LucideMic, LucideX, LucideVolume2 } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, interpolate, Extrapolate } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { hydrationService } from '@/src/services/hydration.service';
import { useUserStore } from '@/src/store/use-user-store';

export default function AIScreen() {
  const { profile } = useUserStore();
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState('Aurora is listening...');
  const [lastAction, setLastAction] = useState<string | null>(null);
  
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (isListening) {
      pulse.value = withRepeat(withTiming(1.5, { duration: 1000 }), -1, true);
    } else {
      pulse.value = withTiming(1);
    }
  }, [isListening]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: interpolate(pulse.value, [1, 1.5], [1, 0.5], Extrapolate.CLAMP),
  }));

  const startListening = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsListening(true);
    setStatus('Listening...');
  };

  const stopListening = async () => {
    setIsListening(false);
    setStatus('Thinking...');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Simulated Intent Detection Logic (as per Roadmap)
    // In a real hackathon app, this would send audio to Whisper -> LLM
    setTimeout(async () => {
      const simulatedText = "I drank 500ml water"; 
      
      if (simulatedText.includes('water') || simulatedText.includes('drank')) {
        const amount = 500;
        try {
          await hydrationService.addLog(profile.auth_user_id, amount);
          setLastAction(`Added ${amount}ml of water to your logs.`);
          setStatus('Action Completed');
        } catch (e) {
          setStatus('Something went wrong');
        }
      } else {
        setStatus('Ready');
      }
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-companion">
      <View className="flex-1 items-center justify-between py-20 px-10">
        <View className="items-center">
          <Typography variant="h1" className="text-white mb-4">Aurora AI</Typography>
          <Typography variant="bodyLarge" className="text-white/70 text-center">
            {status}
          </Typography>
        </View>

        <View className="items-center justify-center">
          <Animated.View 
            style={[animatedStyle]}
            className="w-32 h-32 rounded-full bg-white/20 absolute"
          />
          <TouchableOpacity 
            onPressIn={startListening}
            onPressOut={stopListening}
            activeOpacity={0.9}
            className="w-24 h-24 rounded-full bg-white items-center justify-center shadow-2xl shadow-white/50"
          >
            <LucideMic size={40} color="#6366F1" />
          </TouchableOpacity>
        </View>

        <View className="w-full">
           {lastAction && (
             <View className="bg-white/10 p-6 rounded-2xl border border-white/20">
                <View className="flex-row items-center mb-2">
                   <LucideVolume2 size={20} color="white" className="mr-2" />
                   <Typography className="text-white font-bold">Aurora&apos;s Action</Typography>
                </View>
                <Typography className="text-white/90">{lastAction}</Typography>
             </View>
           )}
           
           {!lastAction && (
             <Typography variant="body" className="text-white/50 text-center px-4">
               Try saying: &quot;I drank 500ml of water&quot; or &quot;Log my sleep for 7 hours&quot;
             </Typography>
           )}
        </View>
      </View>
    </SafeAreaView>
  );
}

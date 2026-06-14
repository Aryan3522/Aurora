import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  SafeAreaView, 
  TouchableOpacity, 
  Alert, 
  StyleSheet, 
  TextInput, 
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard
} from 'react-native';
import { Typography } from '@/src/components/ui/typography';
import { 
  LucideMic, 
  LucideX, 
  LucideSparkles, 
  LucideDroplet,
  LucideMoon,
  LucideUtensils,
  LucideCheck,
  LucideChevronRight,
  LucideClock,
  LucideAlertCircle
} from 'lucide-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  interpolate, 
  FadeIn,
  FadeOut,
  withSpring
} from 'react-native-reanimated';
import { useUserStore } from '@/src/store/use-user-store';
import { LinearGradient } from 'expo-linear-gradient';
import { aiService } from '@/src/services/ai.service';
import { useWhisper } from '@/src/hooks/use-whisper';

const CATEGORIES = [
  { id: 'hydration', label: 'Hydration', icon: LucideDroplet, color: '#06B6D4' },
  { id: 'sleep', label: 'Sleep', icon: LucideMoon, color: '#8B5CF6' },
  { id: 'habits', label: 'Habits', icon: LucideCheck, color: '#10B981' },
  { id: 'nutrition', label: 'Nutrition', icon: LucideUtensils, color: '#F59E0B' },
];

/**
 * Animated Waveform Bar Component
 */
const WaveformBar = ({ level }: { level: number; index: number }) => {
  const height = useSharedValue(10);
  
  useEffect(() => {
    // Add some random variation to each bar for organic feel
    const variance = 1 + (Math.random() * 0.2);
    height.value = withSpring(Math.max(10, level * 80 * variance));
  }, [level, height]);

  const style = useAnimatedStyle(() => ({
    height: height.value,
    opacity: interpolate(height.value, [10, 80], [0.3, 1]),
  }));

  return <Animated.View style={[styles.waveBar, style]} />;
};

export default function AIScreen() {
  const { profile } = useUserStore();
  const [inputText, setInputText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<TextInput>(null);
  
  const {
    isRecording,
    isTranscribing,
    duration,
    meterLevel,
    error,
    startRecording,
    stopRecording
  } = useWhisper({
    initialText: inputText,
    onTranscriptUpdate: (newText) => {
      setInputText(newText);
      // Auto-suggest category for the new full text
      aiService.parseIntent(newText).then(({ category }) => {
        if (category !== 'other') setSelectedCategory(category);
      });
    }
  });

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSaveEntry = async () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);
    const userId = profile?.id || 'guest';
    try {
      const result = await aiService.processIntent(inputText, userId, selectedCategory || undefined);
      if (result.success) {
        await aiService.speak(result.message);
      }
      Alert.alert('Logged', result.message);
      setInputText('');
      setSelectedCategory(null);
      Keyboard.dismiss();
    } catch {
      Alert.alert('Error', 'Failed to process your request.');
    } finally {
      setIsProcessing(false);
    }
  };

  const clearInput = () => {
    setInputText('');
    setSelectedCategory(null);
  };

  const micGlowScale = useSharedValue(1);
  useEffect(() => {
    if (isRecording) {
      micGlowScale.value = withRepeat(withTiming(1.4, { duration: 1000 }), -1, true);
    } else {
      micGlowScale.value = withTiming(1);
    }
  }, [isRecording, micGlowScale]);

  const micGlowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: micGlowScale.value }],
    opacity: interpolate(micGlowScale.value, [1, 1.4], [0.4, 0.1]),
  }));

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <LinearGradient
        colors={['#09090B', '#1E1B4B', '#09090B']}
        style={StyleSheet.absoluteFill}
      />
      
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Typography variant="h1" style={styles.title}>Aurora AI</Typography>
            <Typography variant="body" style={styles.subtitle}>Premium Health Companion</Typography>
          </View>

          <View style={styles.mainContent}>
            {/* Input Card */}
            <View style={styles.inputCard}>
              <View style={styles.inputHeader}>
                <Typography variant="caption" style={styles.label}>
                  {isTranscribing ? 'TRANSCRIBING...' : 'YOUR MESSAGE'}
                </Typography>
                {inputText.length > 0 && !isRecording && (
                  <TouchableOpacity onPress={clearInput}>
                    <LucideX size={18} color="#71717A" />
                  </TouchableOpacity>
                )}
              </View>
              
              <TextInput
                ref={inputRef}
                style={styles.textInput}
                placeholder="Talk to Aurora or type here..."
                placeholderTextColor="rgba(255, 255, 255, 0.3)"
                value={inputText}
                onChangeText={(t) => {
                  setInputText(t);
                  // Manual typing also triggers suggestion
                  aiService.parseIntent(t).then(({ category }) => {
                    if (category !== 'other') setSelectedCategory(category);
                  });
                }}
                multiline
                editable={!isTranscribing}
              />
              
              {isTranscribing && (
                <View style={styles.transcribeOverlay}>
                  <ActivityIndicator color="#6366F1" size="small" />
                </View>
              )}
            </View>

            {/* Error Display */}
            {error && (
              <Animated.View entering={FadeIn} style={styles.errorContainer}>
                <LucideAlertCircle size={16} color="#EF4444" />
                <Typography style={styles.errorText}>{error}</Typography>
              </Animated.View>
            )}

            {/* Category Selection */}
            {inputText.length > 0 && !isRecording && (
              <Animated.View entering={FadeIn} style={styles.categorySection}>
                <Typography variant="caption" style={styles.label}>LOG TO CATEGORY</Typography>
                <View style={styles.categoryGrid}>
                  {CATEGORIES.map((cat) => (
                    <TouchableOpacity 
                      key={cat.id}
                      onPress={() => setSelectedCategory(cat.id)}
                      style={[
                        styles.categoryBtn,
                        selectedCategory === cat.id ? { borderColor: cat.color, backgroundColor: `${cat.color}20` } : {}
                      ]}
                    >
                      <cat.icon size={16} color={selectedCategory === cat.id ? cat.color : '#71717A'} />
                      <Typography style={[
                        styles.categoryLabel,
                        selectedCategory === cat.id ? { color: 'white', fontWeight: '700' } : {}
                      ]}>
                        {cat.label}
                      </Typography>
                    </TouchableOpacity>
                  ))}
                </View>
              </Animated.View>
            )}

            {/* Save Button */}
            {inputText.length > 0 && !isRecording && !isTranscribing && (
              <Animated.View entering={FadeIn} style={styles.saveSection}>
                <TouchableOpacity 
                  style={[styles.saveBtn, !selectedCategory ? styles.saveBtnDisabled : {}]}
                  onPress={handleSaveEntry}
                  disabled={isProcessing || !selectedCategory}
                >
                  {isProcessing ? (
                    <ActivityIndicator color="white" />
                  ) : (
                    <>
                      <Typography style={styles.saveBtnText}>Log to {selectedCategory || '...'}</Typography>
                      <LucideChevronRight size={20} color="white" />
                    </>
                  )}
                </TouchableOpacity>
              </Animated.View>
            )}

            {/* Voice Control Section */}
            <View style={styles.voiceSection}>
              {isRecording ? (
                <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.recordingControls}>
                   <View style={styles.timerRow}>
                     <LucideClock size={16} color="#EF4444" />
                     <Typography style={styles.timerText}>{formatTime(duration)}</Typography>
                   </View>
                   
                   <View style={styles.waveformContainer}>
                      {[...Array(12)].map((_, i) => (
                        <WaveformBar key={i} level={meterLevel} index={i} />
                      ))}
                   </View>

                   <TouchableOpacity 
                    onPress={stopRecording}
                    style={styles.stopButton}
                    activeOpacity={0.8}
                   >
                     <View style={styles.stopIcon} />
                     <Typography style={styles.stopText}>Stop Recording</Typography>
                   </TouchableOpacity>
                </Animated.View>
              ) : (
                <View style={styles.idleControls}>
                  <View style={styles.micContainer}>
                    <Animated.View style={[styles.glowRing, micGlowStyle]} />
                    <TouchableOpacity 
                      onPress={startRecording}
                      disabled={isTranscribing || isProcessing}
                      activeOpacity={0.9}
                      style={[styles.micButton, isTranscribing ? styles.micButtonDisabled : {}]}
                    >
                      <LucideMic size={40} color="#6366F1" />
                    </TouchableOpacity>
                  </View>
                  <Typography style={styles.hintText}>
                    {isTranscribing ? 'Processing speech...' : 'Tap mic to speak'}
                  </Typography>
                </View>
              )}
            </View>

            {/* Suggestions */}
            {!inputText && !isRecording && (
              <Animated.View entering={FadeIn.delay(300)} style={styles.suggestions}>
                <Typography variant="caption" style={styles.label}>TRY SAYING</Typography>
                <View style={styles.suggestionGrid}>
                  <TouchableOpacity onPress={() => setInputText("I drank 500ml water")}>
                    <View style={styles.suggestionChip}>
                      <LucideSparkles size={14} color="#3B82F6" />
                      <Typography style={styles.suggestionText}>&quot;I drank 500ml water&quot;</Typography>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setInputText("Log 8 hours of sleep")}>
                    <View style={styles.suggestionChip}>
                      <LucideSparkles size={14} color="#8B5CF6" />
                      <Typography style={styles.suggestionText}>&quot;Log 8 hours of sleep&quot;</Typography>
                    </View>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 60,
  },
  header: {
    paddingHorizontal: 32,
    paddingTop: 40,
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    color: '#6366F1',
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  mainContent: {
    paddingHorizontal: 24,
  },
  inputCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 20,
    minHeight: 160,
  },
  inputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    color: '#71717A',
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  textInput: {
    color: 'white',
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 30,
    textAlignVertical: 'top',
  },
  transcribeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(9, 9, 11, 0.6)',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 12,
    borderRadius: 16,
    marginBottom: 20,
    gap: 8,
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 14,
    fontWeight: '600',
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  categoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  categoryLabel: {
    color: '#A1A1AA',
    marginLeft: 10,
    fontSize: 14,
  },
  saveSection: {
    marginBottom: 32,
  },
  saveBtn: {
    backgroundColor: '#6366F1',
    height: 64,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  saveBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    opacity: 0.5,
    elevation: 0,
    shadowOpacity: 0,
  },
  saveBtnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '800',
  },
  voiceSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  idleControls: {
    alignItems: 'center',
  },
  micContainer: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(99, 102, 241, 0.3)',
    position: 'absolute',
  },
  micButton: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  micButtonDisabled: {
    backgroundColor: '#F3F4F6',
    opacity: 0.7,
  },
  hintText: {
    color: '#71717A',
    fontWeight: '700',
    marginTop: 20,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 12,
  },
  recordingControls: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 32,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  timerText: {
    color: '#EF4444',
    fontSize: 24,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    gap: 6,
    marginBottom: 32,
  },
  waveBar: {
    width: 4,
    backgroundColor: '#6366F1',
    borderRadius: 2,
  },
  stopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF4444',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 100,
    gap: 12,
  },
  stopIcon: {
    width: 12,
    height: 12,
    backgroundColor: 'white',
    borderRadius: 2,
  },
  stopText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 16,
  },
  suggestions: {
    marginTop: 40,
  },
  suggestionGrid: {
    marginTop: 16,
    gap: 12,
  },
  suggestionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  suggestionText: {
    color: '#D1D5DB',
    marginLeft: 12,
    fontWeight: '600',
    fontSize: 15,
  },
});

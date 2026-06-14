import { useState, useCallback, useRef, useEffect } from 'react';
import { 
  ExpoSpeechRecognitionModule, 
  useSpeechRecognitionEvent 
} from "expo-speech-recognition";
import { aiService } from '../services/ai.service';
import { appendTranscript } from '../utils/text-normalization';
import * as Haptics from 'expo-haptics';

export interface UseWhisperProps {
  onTranscriptUpdate?: (text: string) => void;
  initialText?: string;
}

export const useWhisper = ({ onTranscriptUpdate, initialText = '' }: UseWhisperProps = {}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [duration, setDuration] = useState(0);
  const [meterLevel, setMeterLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const textRef = useRef<string>(initialText);

  // Sync internal text ref with initialText changes (e.g. manual typing)
  useEffect(() => {
    textRef.current = initialText;
  }, [initialText]);

  // Handle recognition results
  useSpeechRecognitionEvent("result", (event) => {
    if (event.results && event.results.length > 0) {
      const result = event.results[0].transcript;
      
      if (event.isFinal) {
        const updatedText = appendTranscript(textRef.current, result);
        textRef.current = updatedText;
        if (onTranscriptUpdate) {
          onTranscriptUpdate(updatedText);
        }
        setIsTranscribing(false);
      } else {
        // Partial result
        const liveText = appendTranscript(textRef.current, result);
        if (onTranscriptUpdate) {
          onTranscriptUpdate(liveText);
        }
      }
    }
  });

  // Handle volume changes for premium meter effect
  useSpeechRecognitionEvent("volumechange", (event) => {
    // volume is usually between -2 and 10
    const normalizedLevel = Math.max(0, (event.value + 2) / 12);
    setMeterLevel(normalizedLevel);
  });

  // Handle start/end
  useSpeechRecognitionEvent("start", () => {
    setIsRecording(true);
    setDuration(0);
    setIsTranscribing(false);
  });

  useSpeechRecognitionEvent("end", () => {
    setIsRecording(false);
    if (!isTranscribing) {
      setIsTranscribing(true); // Final processing
    }
  });

  // Handle errors
  useSpeechRecognitionEvent("error", (event) => {
    setIsRecording(false);
    setIsTranscribing(false);
    if (event.error === "no-speech") return;
    setError(`Recognition error: ${event.error}`);
    aiService.log('SPEECH_ERROR', event);
  });

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
      if (!result.granted) {
        setError("Microphone permission denied");
        return;
      }

      await ExpoSpeechRecognitionModule.start({
        lang: "en-US",
        interimResults: true,
      });

      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      // Start timer
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 100);
      }, 100);

      aiService.log('RECORDING_STARTED');
    } catch (err: any) {
      setError(err.message || 'Failed to start recording');
      aiService.log('RECORDING_START_FAILED', err);
    }
  }, []);

  const stopRecording = useCallback(async () => {
    try {
      if (timerRef.current) clearInterval(timerRef.current);
      ExpoSpeechRecognitionModule.stop();
      setIsRecording(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      aiService.log('STOPPED_RECORDING');
    } catch {
      setError('Failed to stop recording');
    }
  }, []);

  return {
    isRecording,
    isTranscribing,
    duration,
    meterLevel,
    error,
    startRecording,
    stopRecording,
  };
};

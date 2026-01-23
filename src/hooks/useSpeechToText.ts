/**
 * Speech to Text Hook
 * Custom hook for managing browser speech recognition
 */

import { useCallback, useEffect, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

import type { AppDispatch } from '@/features/store';
import { showToast } from '@/features/toast/toastSlice';

/**
 * Speech recognition error types
 */
enum SpeechRecognitionErrorType {
  NOT_ALLOWED = 'NotAllowedError',
  NOT_FOUND = 'NotFoundError',
  NETWORK = 'NetworkError',
  NO_SPEECH = 'NoSpeechError',
  ABORTED = 'AbortedError',
  AUDIO_CAPTURE = 'AudioCaptureError',
  LANGUAGE_NOT_SUPPORTED = 'LanguageNotSupportedError',
  SERVICE_NOT_ALLOWED = 'ServiceNotAllowedError',
}

/**
 * Browser detection result
 */
interface BrowserInfo {
  isSafari: boolean;
  isChrome: boolean;
  isFirefox: boolean;
  isEdge: boolean;
  isBrowserSupported: boolean;
  isSecureContext: boolean;
}

/**
 * Speech recognition options
 */
interface SpeechRecognitionOptions {
  language?: string;
  continuous?: boolean;
  interimResults?: boolean;
  maxAlternatives?: number;
}

/**
 * Hook return type
 */
interface UseSpeechToTextReturn {
  transcript: string;
  listening: boolean;
  toggleListening: () => Promise<void>;
  resetTranscript: () => void;
  startListening: () => Promise<void>;
  stopListening: () => void;
  browserInfo: BrowserInfo;
  isSupported: boolean;
}

/**
 * Default speech recognition options
 */
const DEFAULT_OPTIONS: SpeechRecognitionOptions = {
  language: 'ko-KR',
  continuous: true,
  interimResults: true,
  maxAlternatives: 1,
};

/**
 * Error messages for speech recognition
 */
const ERROR_MESSAGES = {
  BROWSER_NOT_SUPPORTED: '이 브라우저는 음성 인식을 지원하지 않습니다.',
  SAFARI_LIMITED:
    'Safari에서는 음성 인식 기능이 제한적으로만 작동합니다. Chrome 사용을 권장합니다.',
  HTTPS_REQUIRED: '음성 인식은 HTTPS 환경에서만 사용할 수 있습니다.',
  MICROPHONE_PERMISSION: '마이크 권한이 필요합니다. 브라우저 설정에서 허용해주세요.',
  MICROPHONE_NOT_FOUND: '마이크를 찾을 수 없습니다.',
  SPEECH_RECOGNITION_FAILED: '음성 인식 실패',
  SPEECH_RECOGNITION_STOPPED: '음성 인식 중지 오류',
  SPEECH_RECOGNITION_START_FAILED: '음성 인식을 시작할 수 없습니다',
} as const;

/**
 * Detect browser information
 */
const detectBrowser = (): BrowserInfo => {
  const { userAgent } = navigator;

  return {
    isSafari: /Safari/.test(userAgent) && !/Chrome/.test(userAgent) && !/Edg/.test(userAgent),
    isChrome: /Chrome/.test(userAgent) && !/Edg/.test(userAgent),
    isFirefox: /Firefox/.test(userAgent),
    isEdge: /Edg/.test(userAgent),
    isBrowserSupported: Boolean(
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition,
    ),
    isSecureContext: window.isSecureContext ?? false,
  };
};

/**
 * Check if the current environment supports speech recognition
 */
const checkEnvironmentSupport = (): {
  isSupported: boolean;
  reason?: string;
} => {
  // Check for HTTPS or localhost
  if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
    return {
      isSupported: false,
      reason: ERROR_MESSAGES.HTTPS_REQUIRED,
    };
  }

  // Check for browser support
  const browserInfo = detectBrowser();
  if (!browserInfo.isBrowserSupported) {
    return {
      isSupported: false,
      reason: ERROR_MESSAGES.BROWSER_NOT_SUPPORTED,
    };
  }

  return {
    isSupported: true,
  };
};

/**
 * Custom hook for speech to text functionality
 *
 * @param options - Speech recognition options
 * @returns Speech to text state and handlers
 *
 * @example
 * ```tsx
 * const {
 *   transcript,
 *   listening,
 *   toggleListening,
 *   resetTranscript
 * } = useSpeechToText();
 * ```
 */
export const useSpeechToText = (
  options: SpeechRecognitionOptions = DEFAULT_OPTIONS,
): UseSpeechToTextReturn => {
  const dispatch = useDispatch<AppDispatch>();
  const { listening, resetTranscript, finalTranscript, browserSupportsSpeechRecognition } =
    useSpeechRecognition();

  // Get browser information
  const browserInfo = useMemo(() => detectBrowser(), []);

  // Check environment support
  const environmentSupport = useMemo(() => checkEnvironmentSupport(), []);

  // Overall support status
  const isSupported = environmentSupport.isSupported && browserSupportsSpeechRecognition;

  /**
   * Handle speech recognition errors
   */
  const handleSpeechError = useCallback(
    (error: any) => {
      console.error('Speech recognition error:', error);

      let message = `${ERROR_MESSAGES.SPEECH_RECOGNITION_FAILED}: `;

      if (error.error) {
        // SpeechRecognitionError event
        switch (error.error) {
          case 'not-allowed':
            message = ERROR_MESSAGES.MICROPHONE_PERMISSION;
            break;
          case 'no-speech':
            message = '음성이 감지되지 않았습니다.';
            break;
          case 'audio-capture':
            message = '오디오 캡처에 실패했습니다.';
            break;
          case 'network':
            message = '네트워크 오류가 발생했습니다.';
            break;
          default:
            message += error.error;
        }
      } else if (error.name === SpeechRecognitionErrorType.NOT_ALLOWED) {
        message = ERROR_MESSAGES.MICROPHONE_PERMISSION;
      } else if (error.name === SpeechRecognitionErrorType.NOT_FOUND) {
        message = ERROR_MESSAGES.MICROPHONE_NOT_FOUND;
      } else if (error.message) {
        message = `${ERROR_MESSAGES.SPEECH_RECOGNITION_START_FAILED}: ${error.message}`;
      } else {
        message += '알 수 없는 오류';
      }

      dispatch(
        showToast({
          message,
          severity: 'error',
        }),
      );
    },
    [dispatch],
  );

  /**
   * Set up speech recognition event handlers
   */
  useEffect(() => {
    if (!isSupported) return;

    // Success handler
    const handleStart = () => {
      console.info('Speech recognition started');
    };

    // Error handler
    const handleError = (event: any) => {
      handleSpeechError(event);
    };

    // End handler
    const handleEnd = () => {
      console.info('Speech recognition ended');
    };

    // Attach event listeners
    SpeechRecognition.onstart = handleStart;
    SpeechRecognition.onerror = handleError;
    SpeechRecognition.onend = handleEnd;

    // Cleanup
    return () => {
      SpeechRecognition.onstart = null;
      SpeechRecognition.onerror = null;
      SpeechRecognition.onend = null;
    };
  }, [isSupported, handleSpeechError]);

  /**
   * Start listening for speech
   */
  const startListening = useCallback(async (): Promise<void> => {
    // Check browser support
    if (!isSupported) {
      dispatch(
        showToast({
          message: environmentSupport.reason || ERROR_MESSAGES.BROWSER_NOT_SUPPORTED,
          severity: 'error',
        }),
      );
      return;
    }

    // Safari warning
    if (browserInfo.isSafari) {
      dispatch(
        showToast({
          message: ERROR_MESSAGES.SAFARI_LIMITED,
          severity: 'warning',
        }),
      );
    }

    try {
      // Request microphone permission explicitly
      await navigator.mediaDevices.getUserMedia({ audio: true });

      // Reset transcript before starting
      resetTranscript();

      // Start speech recognition
      await SpeechRecognition.startListening({
        ...DEFAULT_OPTIONS,
        ...options,
      });
    } catch (error: any) {
      handleSpeechError(error);
    }
  }, [
    isSupported,
    environmentSupport.reason,
    browserInfo.isSafari,
    options,
    dispatch,
    resetTranscript,
    handleSpeechError,
  ]);

  /**
   * Stop listening for speech
   */
  const stopListening = useCallback((): void => {
    try {
      SpeechRecognition.stopListening();
    } catch (error: any) {
      dispatch(
        showToast({
          message: `${ERROR_MESSAGES.SPEECH_RECOGNITION_STOPPED}: ${error.message || error}`,
          severity: 'error',
        }),
      );
    }
  }, [dispatch]);

  /**
   * Toggle listening state
   */
  const toggleListening = useCallback(async (): Promise<void> => {
    if (listening) {
      stopListening();
    } else {
      await startListening();
    }
  }, [listening, startListening, stopListening]);

  return {
    transcript: finalTranscript,
    listening,
    toggleListening,
    resetTranscript,
    startListening,
    stopListening,
    browserInfo,
    isSupported,
  };
};

// Default export for backward compatibility
export default useSpeechToText;

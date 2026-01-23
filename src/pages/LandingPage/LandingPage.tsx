/**
 * Landing Page Component
 * Main entry page for Glo Assembly - Note capture interface with voice and image support
 */

import { type KeyboardEvent, type ChangeEvent, useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { Button, CircularProgress, Input, Typography, useTheme, type Theme } from '@mui/material';
import { Box, keyframes } from '@mui/system';
import { Circle, Image, Mic, Square, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { createNoteWithSuggestion } from '@/features/notes/noteSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
// @ts-ignore - Will be converted to TypeScript later
import useSpeechToText from '@/hooks/useSpeechToText';
// @ts-ignore - Will be converted to TypeScript later
import CloudinaryUploadWidget from '@/utils/CloudinaryUploadWidget';

// ============================================
// Types
// ============================================

/**
 * Speech to text hook return type
 */
interface SpeechToTextHook {
  transcript: string;
  listening: boolean;
  toggleListening: () => void;
  error?: Error | null;
}

/**
 * Note creation payload
 */
interface CreateNotePayload {
  content: string;
  images: string[];
}

/**
 * API Error response
 */
interface ApiError {
  status?: number;
  message?: string;
}

/**
 * Cloudinary upload widget props
 */
interface CloudinaryWidgetProps {
  uploadImage: (url: string) => void;
  children: (openWidget: () => void) => React.ReactNode;
}

// ============================================
// Constants
// ============================================

const MAX_IMAGE_COUNT = 5;
const REDIRECT_DELAY = 1500;

// ============================================
// Animations
// ============================================

/**
 * Wave animation for recording indicator
 */
const waveAnimation = () => keyframes`
  0%, 100% {
    height: 2px;
    opacity: 0.4;
  }
  50% {
    height: 1rem;
    opacity: 1;
  }
`;

/**
 * Pulse animation for recording dot
 */
const pulseAnimation = () => keyframes`
  0%, 100% {
    opacity: 0.4;
  }
  50% {
    opacity: 1;
  }
`;

// ============================================
// Sub-components
// ============================================

/**
 * Header Section Component
 */
const HeaderSection = ({ theme }: { theme: Theme }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      paddingInline: '1rem',
      marginBottom: 5,
    }}
  >
    <Typography
      sx={{
        textAlign: 'center',
        fontSize: '0.875rem',
        fontWeight: 900,
        letterSpacing: 2,
        color: theme.palette.text.accent,
        marginBottom: 4,
      }}
    >
      GLO ASSEMBLY WORKS
    </Typography>
    <Typography
      component="h1"
      sx={{
        fontFamily: '"Playfair Display", serif',
        fontWeight: 700,
        textAlign: 'center',
        fontSize: { md: 48, xs: 36 },
        marginBottom: 4,
      }}
    >
      Drop your thoughts.
    </Typography>
    <Typography
      component="p"
      sx={{
        textAlign: 'center',
        fontSize: 18,
        color: theme.palette.text.secondary,
      }}
    >
      Every random note, every fleeting idea, Glo Assembly captures it all.
      <br />
      Instantly organized with tasks and reminders added to your calendar.
    </Typography>
  </Box>
);

/**
 * Image Preview Component
 */
interface ImagePreviewProps {
  url: string;
  index: number;
  onRemove: (index: number) => void;
  theme: Theme;
}

const ImagePreview = ({ url, index, onRemove, theme }: ImagePreviewProps) => (
  <Box sx={{ position: 'relative', width: '80px', height: '80px' }}>
    <Box
      component="img"
      src={url}
      alt={`uploaded-${index}`}
      sx={{
        objectFit: 'cover',
        width: 80,
        height: 80,
        borderRadius: '0.5rem',
        boxShadow: '0 0 6px #00000011',
      }}
    />
    <Button
      onClick={() => onRemove(index)}
      aria-label={`Remove image ${index + 1}`}
      sx={{
        position: 'absolute',
        top: '-0.5rem',
        right: '-0.5rem',
        minWidth: '1.5rem',
        width: '1.5rem',
        height: '1.5rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '2rem',
        padding: 0,
        background: theme.palette.text.accent,
        '&:hover': {
          opacity: 0.8,
        },
      }}
    >
      <X size={12} color={theme.palette.background.paper} />
    </Button>
  </Box>
);

/**
 * Recording Indicator Component
 */
const RecordingIndicator = ({ theme }: { theme: Theme }) => {
  const wave = waveAnimation();
  const pulse = pulseAnimation();

  return (
    <Box
      sx={{
        position: 'absolute',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        top: '0.625rem',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Box sx={{ animation: `${pulse} 1.5s ease-in-out infinite` }}>
          <Circle size={12} fill="#FF6900" color="none" />
        </Box>
        <Typography
          sx={{
            fontSize: '0.75rem',
            color: theme.palette.text.accent,
            marginRight: 2,
          }}
        >
          Recording...
        </Typography>
      </Box>
      {Array.from({ length: 15 }).map((_, i) => (
        <Box
          key={i}
          sx={{
            marginRight: 0.3,
            width: '2px',
            height: '1rem',
            bgcolor: theme.palette.text.accent,
            borderRadius: '2px',
            animation: `${wave} 1.5s ease-in-out infinite`,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </Box>
  );
};

// ============================================
// Component
// ============================================

/**
 * LandingPage Component
 *
 * Main landing page with note capture functionality.
 * Features:
 * - Text input for quick thoughts
 * - Voice recording with speech-to-text
 * - Image upload support (up to 5 images)
 * - Auto-save and redirect to collections
 * - Responsive design with animations
 *
 * @example
 * ```tsx
 * <Route path="/" element={<LandingPage />} />
 * ```
 */
const LandingPage = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Redux state
  const { loading: isSaving } = useAppSelector((state) => state.notes);

  // Speech to text hook
  const { transcript, listening, toggleListening } = useSpeechToText() as SpeechToTextHook;

  // Local state
  const [inputValue, setInputValue] = useState<string>('');
  const [imgURLs, setImgURLs] = useState<string[]>([]);

  /**
   * Update input value when transcript changes
   */
  useEffect(() => {
    if (transcript) {
      setInputValue((prev) => prev + transcript);
    }
  }, [transcript]);

  /**
   * Handle text input change
   */
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  /**
   * Submit note to backend
   */
  const handleSubmit = async (): Promise<void> => {
    // Prevent submission while recording or saving
    if (listening || isSaving) return;

    const hasContent = inputValue.trim().length > 0;
    const hasImages = imgURLs.length > 0;

    if (hasContent || hasImages) {
      try {
        const payload: CreateNotePayload = {
          content: inputValue.trim(),
          images: imgURLs,
        };

        await dispatch(createNoteWithSuggestion(payload) as any).unwrap();

        // Clear form
        setInputValue('');
        setImgURLs([]);

        // Navigate to collections
        navigate('/collections');
      } catch (error) {
        const apiError = error as ApiError;

        // Handle authentication error
        if (apiError?.status === 401) {
          setTimeout(() => {
            navigate('/login');
          }, REDIRECT_DELAY);
        }

        // Other errors are handled by Redux/toast notifications
        console.error('Failed to create note:', error);
      }
    }
  };

  /**
   * Handle keyboard shortcuts
   */
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Submit on Enter (without Shift)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSubmit();
    }
  };

  /**
   * Add uploaded image URL
   */
  const uploadImage = (url: string): void => {
    if (imgURLs.length < MAX_IMAGE_COUNT) {
      setImgURLs((prev) => [...prev, url]);
    }
  };

  /**
   * Remove image by index
   */
  const removeImage = (index: number): void => {
    setImgURLs((prev) => prev.filter((_, i) => i !== index));
  };

  /**
   * Check if submit button should be disabled
   */
  const isSubmitDisabled = (): boolean => {
    return listening || isSaving || (!inputValue.trim() && imgURLs.length === 0);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100vh',
        background: theme.palette.background.default,
      }}
    >
      {/* Header Section */}
      <HeaderSection theme={theme} />

      {/* Image Preview Section */}
      {imgURLs.length > 0 && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1,
            marginBottom: '0.75rem',
          }}
        >
          {imgURLs.map((url, index) => (
            <ImagePreview
              key={`img-${index}`}
              url={url}
              index={index}
              onRemove={removeImage}
              theme={theme}
            />
          ))}

          {/* Add More Images Button */}
          {MAX_IMAGE_COUNT - imgURLs.length > 0 && (
            <CloudinaryUploadWidget uploadImage={uploadImage}>
              {(openWidget: () => void) => (
                <Button
                  onClick={openWidget}
                  aria-label={`Add ${MAX_IMAGE_COUNT - imgURLs.length} more images`}
                  sx={{
                    height: '80px',
                    width: '80px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    border: `1px dashed ${theme.palette.border.strong}`,
                    margin: '0 1rem',
                    fontSize: '0.75rem',
                    lineHeight: '1rem',
                    color: theme.palette.text.secondary,
                    '&:hover': {
                      backgroundColor: theme.palette.action.hover,
                    },
                  }}
                >
                  + Add {MAX_IMAGE_COUNT - imgURLs.length} more
                </Button>
              )}
            </CloudinaryUploadWidget>
          )}
        </Box>
      )}

      {/* Main Input Box */}
      <Box
        sx={{
          position: 'relative',
          height: '120px',
          width: { xs: '80%', md: '60%', lg: '55%', xl: '45%' },
          border: `1px solid ${listening ? theme.palette.text.accent : 'transparent'}`,
          backgroundColor:
            theme.palette.mode === 'dark' ? theme.palette.background.paper : '#f3f5fd',
          borderRadius: 8,
          overflow: 'hidden',
          padding: '16px 92px 48px 24px',
          marginBottom: 10,
          transition: 'all 0.3s ease',
          '&:focus-within': {
            border: `1px solid ${theme.palette.border.strong}`,
          },
        }}
      >
        {/* Recording Indicator */}
        {listening && <RecordingIndicator theme={theme} />}

        {/* Text Input */}
        <Input
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={listening}
          sx={{
            display: listening ? 'none' : 'flex',
            alignItems: 'start',
            padding: 0,
            height: '66px',
            width: '100%',
            overflow: 'hidden',
            '& .MuiInputBase-input': {
              maxHeight: '66px',
              overflow: 'auto !important',
              fontSize: '14px',
              boxSizing: 'border-box',
              '&::placeholder': {
                fontSize: '14px',
                color: theme.palette.text.secondary,
                opacity: 1,
              },
              '&::-webkit-scrollbar': {
                width: '6px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: 'transparent',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor:
                  theme.palette.mode === 'dark' ? theme.palette.border.default : '#d1d5db',
                borderRadius: '3px',
                '&:hover': {
                  backgroundColor:
                    theme.palette.mode === 'dark' ? theme.palette.border.strong : '#9ca3af',
                },
              },
            },
          }}
          disableUnderline
          multiline
          rows={3}
          placeholder={listening ? '' : '여기에 무엇이든 입력하세요... 정리는 맡겨주세요!'}
          inputProps={{
            'aria-label': 'Note input',
            maxLength: 5000,
          }}
        />

        {/* Action Buttons */}
        {listening ? (
          // Stop Recording Button
          <Box
            sx={{
              position: 'absolute',
              bottom: '8px',
              left: '20px',
              display: 'flex',
              gap: 0.5,
            }}
          >
            <Box
              onClick={toggleListening}
              role="button"
              tabIndex={0}
              aria-label="Stop recording"
              sx={{
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '30px',
                background: theme.palette.text.accent,
                cursor: 'pointer',
                '&:hover': {
                  opacity: 0.8,
                },
              }}
            >
              <Square color="#fff" fill="#fff" size={16} strokeWidth={1.5} />
            </Box>
          </Box>
        ) : (
          // Mic and Image Upload Buttons
          <Box
            sx={{
              position: 'absolute',
              bottom: '8px',
              left: '20px',
              display: 'flex',
              gap: 0.5,
            }}
          >
            <Button
              disabled={listening}
              onClick={toggleListening}
              disableRipple
              aria-label="Start voice recording"
              sx={{
                minWidth: '40px',
                height: '40px',
                padding: 0,
                borderRadius: '30px',
                '&:hover': {
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            >
              <Mic color="#737373" size={20} strokeWidth={1.5} />
            </Button>

            <CloudinaryUploadWidget uploadImage={uploadImage}>
              {(openWidget: () => void) => (
                <Button
                  onClick={openWidget}
                  disableRipple
                  aria-label="Upload image"
                  sx={{
                    minWidth: '40px',
                    height: '40px',
                    padding: 0,
                    borderRadius: '30px',
                    '&:hover': {
                      backgroundColor: theme.palette.action.hover,
                    },
                  }}
                >
                  <Image color="#737373" size={20} strokeWidth={1.5} />
                </Button>
              )}
            </CloudinaryUploadWidget>
          </Box>
        )}

        {/* Submit Button */}
        <Button
          onClick={() => void handleSubmit()}
          disabled={isSubmitDisabled()}
          disableRipple
          aria-label="Save note"
          sx={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            minWidth: '36px',
            height: '36px',
            padding: 0,
            margin: 2,
            borderRadius: '30px',
            backgroundColor: isSaving ? '#a0aacf' : '#c0ccf2',
            boxShadow: '0 0 3px #0000003c',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: '#b0bbdfff',
            },
            '&:active': {
              transform: 'translateY(2px)',
            },
            '&:disabled': {
              backgroundColor: '#d2d2d2ff',
              cursor: 'not-allowed',
            },
          }}
        >
          {isSaving ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <CircularProgress size={16} sx={{ color: 'white' }} />
            </Box>
          ) : (
            <AddIcon sx={{ width: '16px', fill: 'white' }} />
          )}
        </Button>
      </Box>
    </Box>
  );
};

// ============================================
// Exports
// ============================================

export default LandingPage;

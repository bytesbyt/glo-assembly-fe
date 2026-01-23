/**
 * Theme Module Type Definitions
 * Types for theme configuration and context
 */

import type { ReactNode } from 'react';

import type { Theme } from '@mui/material/styles';

// ============================================
// Theme Mode Types
// ============================================

/**
 * Application theme modes
 */
export type ThemeMode = 'light' | 'dark';

/**
 * Theme preference sources
 */
export type ThemePreferenceSource = 'user' | 'system' | 'default';

// ============================================
// Context Types
// ============================================

/**
 * Color mode context value
 */
export interface ColorModeContextValue {
  /**
   * Current theme mode
   */
  mode: ThemeMode;

  /**
   * Toggle between light and dark modes
   */
  toggle: () => void;

  /**
   * Set specific theme mode
   */
  setMode?: (mode: ThemeMode) => void;

  /**
   * Reset to system preference
   */
  resetToSystem?: () => void;

  /**
   * Theme preference source
   */
  preferenceSource?: ThemePreferenceSource;
}

// ============================================
// Provider Props
// ============================================

/**
 * Theme provider props
 */
export interface ThemeProviderProps {
  /**
   * Child components
   */
  children: ReactNode;

  /**
   * Initial theme mode
   */
  initialMode?: ThemeMode;

  /**
   * Whether to persist theme preference
   */
  persistPreference?: boolean;

  /**
   * Storage key for theme preference
   */
  storageKey?: string;

  /**
   * Whether to follow system preference
   */
  followSystem?: boolean;

  /**
   * Custom theme configuration
   */
  customTheme?: Partial<Theme>;
}

// ============================================
// Theme Configuration
// ============================================

/**
 * Theme configuration options
 */
export interface ThemeConfig {
  /**
   * Default theme mode
   */
  defaultMode?: 'light' | 'dark' | 'system';

  /**
   * Primary color
   */
  primaryColor?: string;

  /**
   * Secondary color
   */
  secondaryColor?: string;

  /**
   * Font family
   */
  fontFamily?: string;

  /**
   * Base font size
   */
  fontSize?: number;

  /**
   * Border radius scale
   */
  borderRadius?: number;

  /**
   * Custom palette colors
   */
  customColors?: Record<string, string>;
}

/**
 * Theme creation options
 */
export interface ThemeOptions {
  mode: ThemeMode;
  config?: ThemeConfig;
}

// ============================================
// Component Style Types
// ============================================

/**
 * Common theme-aware component props
 */
export interface ThemedComponentProps {
  /**
   * Force specific theme mode for component
   */
  forceMode?: ThemeMode;

  /**
   * Additional CSS class names
   */
  className?: string;

  /**
   * Inline styles
   */
  style?: React.CSSProperties;
}

// ============================================
// Utility Types
// ============================================

/**
 * Theme transition configuration
 */
export interface ThemeTransition {
  /**
   * Transition duration in milliseconds
   */
  duration?: number;

  /**
   * CSS transition timing function
   */
  easing?: string;

  /**
   * Properties to transition
   */
  properties?: string[];
}

/**
 * System theme detection result
 */
export interface SystemThemeDetection {
  /**
   * Detected system theme
   */
  theme: ThemeMode;

  /**
   * Whether system theme detection is supported
   */
  isSupported: boolean;

  /**
   * Media query match object
   */
  mediaQuery?: MediaQueryList;
}

// ============================================
// Hook Return Types
// ============================================

/**
 * useThemeMode hook return type
 */
export interface UseThemeModeReturn {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
  isDark: boolean;
  isLight: boolean;
}

/**
 * useSystemTheme hook return type
 */
export interface UseSystemThemeReturn {
  systemTheme: ThemeMode | null;
  isSupported: boolean;
  matches: boolean;
}

/**
 * useThemeTransition hook return type
 */
export interface UseThemeTransitionReturn {
  isTransitioning: boolean;
  startTransition: (callback: () => void) => void;
  transitionDuration: number;
}

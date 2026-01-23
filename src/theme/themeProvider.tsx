/**
 * Theme Provider Component
 * Manages theme state and provides theme context to the application
 */

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';

// @ts-ignore - theme.js will be converted to TypeScript later
import { makeTheme } from './theme';

import type { ColorModeContextValue, ThemeMode, ThemeProviderProps } from './types';

// ============================================
// Constants
// ============================================

/**
 * Local storage key for theme preference
 */
const STORAGE_KEY = 'themeMode';

/**
 * Default theme mode
 */
const DEFAULT_MODE: ThemeMode = 'light';

// ============================================
// Context
// ============================================

/**
 * Color mode context for theme management
 */
const ColorModeContext = createContext<ColorModeContextValue | undefined>(undefined);

// ============================================
// Hooks
// ============================================

/**
 * Hook to access color mode context
 * @throws Error if used outside of ThemeRegistry provider
 */
export const useColorMode = (): ColorModeContextValue => {
  const context = useContext(ColorModeContext);

  if (!context) {
    throw new Error('useColorMode must be used within ThemeRegistry');
  }

  return context;
};

/**
 * Hook to detect system theme preference
 */
const useSystemThemePreference = (): ThemeMode | null => {
  const [systemTheme, setSystemTheme] = useState<ThemeMode | null>(() => {
    if (typeof window === 'undefined') return null;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    return mediaQuery.matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };

    // Check if addEventListener is supported
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    // Fallback for older browsers
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return systemTheme;
};

// ============================================
// Utility Functions
// ============================================

/**
 * Get saved theme preference from localStorage
 */
const getSavedThemeMode = (): ThemeMode | null => {
  if (typeof window === 'undefined') return null;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch (error) {
    console.warn('Failed to get saved theme mode:', error);
    return null;
  }
};

/**
 * Save theme preference to localStorage
 */
const saveThemeMode = (mode: ThemeMode): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch (error) {
    console.warn('Failed to save theme mode:', error);
  }
};

// ============================================
// Main Component
// ============================================

/**
 * Theme Registry Component
 *
 * Provides theme context and Material-UI theme to the application.
 * Manages theme state, persistence, and system preference detection.
 *
 * @example
 * ```tsx
 * <ThemeRegistry>
 *   <App />
 * </ThemeRegistry>
 * ```
 */
const ThemeRegistry = ({
  children,
  initialMode,
  persistPreference = true,
  storageKey = STORAGE_KEY,
  followSystem = false,
  customTheme,
}: ThemeProviderProps) => {
  // Get system theme preference
  const systemTheme = useSystemThemePreference();

  // Initialize theme mode
  const [mode, setMode] = useState<ThemeMode>(() => {
    // Priority: initialMode > saved preference > system preference > default
    if (initialMode) return initialMode;

    const saved = getSavedThemeMode();
    if (saved && !followSystem) return saved;

    if (followSystem && systemTheme) return systemTheme;

    return DEFAULT_MODE;
  });

  // Create Material-UI theme
  const theme = useMemo(() => {
    const baseTheme = makeTheme(mode);

    // Merge with custom theme if provided
    if (customTheme) {
      return {
        ...baseTheme,
        ...customTheme,
      };
    }

    return baseTheme;
  }, [mode, customTheme]);

  /**
   * Toggle between light and dark modes
   */
  const toggle = useCallback(() => {
    setMode((prevMode) => {
      const nextMode = prevMode === 'light' ? 'dark' : 'light';

      if (persistPreference) {
        saveThemeMode(nextMode);
      }

      return nextMode;
    });
  }, [persistPreference]);

  /**
   * Set specific theme mode
   */
  const setSpecificMode = useCallback(
    (newMode: ThemeMode) => {
      setMode(newMode);

      if (persistPreference) {
        saveThemeMode(newMode);
      }
    },
    [persistPreference],
  );

  /**
   * Reset to system preference
   */
  const resetToSystem = useCallback(() => {
    if (systemTheme) {
      setMode(systemTheme);

      if (persistPreference) {
        // Clear saved preference to use system
        try {
          localStorage.removeItem(storageKey);
        } catch (error) {
          console.warn('Failed to clear saved theme:', error);
        }
      }
    }
  }, [systemTheme, persistPreference, storageKey]);

  // Follow system theme changes if enabled
  useEffect(() => {
    if (followSystem && systemTheme) {
      setMode(systemTheme);
    }
  }, [followSystem, systemTheme]);

  // Apply theme class to document root for CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light-theme', 'dark-theme');
    root.classList.add(`${mode}-theme`);

    // Also set color-scheme for native elements
    root.style.colorScheme = mode;
  }, [mode]);

  // Create context value
  const contextValue = useMemo<ColorModeContextValue>(
    () => ({
      mode,
      toggle,
      setMode: setSpecificMode,
      resetToSystem,
      preferenceSource: followSystem && systemTheme === mode ? 'system' : 'user',
    }),
    [mode, toggle, setSpecificMode, resetToSystem, followSystem, systemTheme],
  );

  return (
    <ColorModeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

// ============================================
// Default Props & Exports
// ============================================

ThemeRegistry.defaultProps = {
  persistPreference: true,
  storageKey: STORAGE_KEY,
  followSystem: false,
} satisfies Partial<ThemeProviderProps>;

export default ThemeRegistry;
export { ThemeRegistry, ColorModeContext };
export type { ThemeMode, ColorModeContextValue };

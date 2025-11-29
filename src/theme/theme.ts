/**
 * Theme Configuration
 * Material-UI theme definitions for light and dark modes
 */

import { createTheme, type Theme, type ThemeOptions, type PaletteMode } from '@mui/material/styles';

// ============================================
// Type Augmentations
// ============================================

/**
 * Extend Material-UI's theme to include custom properties
 */
declare module '@mui/material/styles' {
  interface Palette {
    border: {
      default: string;
      strong: string;
      warning: string;
      error: string;
    };
    category: {
      task: string;
      idea: string;
      work: string;
      reminder: string;
      goal: string;
      personal: string;
      other: string;
    };
  }

  interface PaletteOptions {
    border?: {
      default: string;
      strong: string;
      warning: string;
      error: string;
    };
    category?: {
      task: string;
      idea: string;
      work: string;
      reminder: string;
      goal: string;
      personal: string;
      other: string;
    };
  }

  interface TypeText {
    accent: string;
    error: string;
  }
}

// ============================================
// Types
// ============================================

/**
 * Custom theme palette configuration
 */
interface CustomPalette {
  mode: PaletteMode;
  background: {
    default: string;
    paper: string;
  };
  text: {
    primary: string;
    secondary: string;
    accent: string;
    error: string;
  };
  primary: {
    main: string;
    contrastText: string;
  };
  secondary: {
    main: string;
    contrastText: string;
  };
  border: {
    default: string;
    strong: string;
    warning: string;
    error: string;
  };
}

/**
 * Heatmap color configuration for task density visualization
 */
interface HeatmapColors {
  empty: string;
  low: string;
  medium: string;
  high: string;
  veryHigh: string;
}

/**
 * Category color configuration
 */
interface CategoryColors {
  task: string;
  idea: string;
  work: string;
  reminder: string;
  goal: string;
  personal: string;
  other: string;
}

// ============================================
// Theme Palettes
// ============================================

/**
 * Light mode palette configuration
 */
const lightPalette: CustomPalette = {
  mode: 'light',
  background: {
    default: '#e5ebf9',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#0a0a0a',
    secondary: '#737373',
    accent: '#FF6900',
    error: '#ef4444',
  },
  primary: {
    main: '#8EA5E7',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#C3CEF4',
    contrastText: '#FFFFFF',
  },
  border: {
    default: '#e5e7eb',
    strong: '#898989',
    warning: '#fbbf24',
    error: '#ef4444',
  },
} as const;

/**
 * Dark mode palette configuration
 * TODO: Color adjustments needed for better accessibility
 */
const darkPalette: CustomPalette = {
  mode: 'dark',
  background: {
    default: '#1a1b2e',
    paper: '#111122',
  },
  text: {
    primary: '#f3f4f6',
    secondary: '#9ca3af',
    accent: '#06b6d4',
    error: '#ef4444',
  },
  primary: {
    main: '#5b8cff',
    contrastText: '#0b0b0c',
  },
  secondary: {
    main: '#8b5cf6',
    contrastText: '#ffffff',
  },
  border: {
    default: '#374151',
    strong: '#9ca3af',
    warning: '#f59e0b',
    error: '#ef4444',
  },
} as const;

/**
 * Category colors shared across themes
 */
const categoryColors: CategoryColors = {
  task: '#2F6DF9',
  idea: '#5AA1FA',
  work: '#119D77',
  reminder: '#fd7642',
  goal: '#fe76a2',
  personal: '#fe76a2',
  other: '#E3ABA7',
} as const;

// ============================================
// Theme Factory
// ============================================

/**
 * Creates a Material-UI theme with custom configuration
 *
 * Theme usage:
 * - background: palette.background.default / paper
 * - foreground: palette.text.primary
 * - muted: palette.text.secondary
 * - accent: palette.text.accent
 * - borders: palette.border.default / strong / warning / error
 * - categories: palette.category.task / idea / work / etc.
 *
 * @param mode - Theme mode ('light' or 'dark')
 * @returns Configured Material-UI theme
 *
 * @example
 * ```tsx
 * const theme = makeTheme('light');
 *
 * // Using theme in components
 * <Box sx={{
 *   bgcolor: 'background.default',
 *   color: 'text.primary',
 *   borderColor: 'border.default'
 * }}>
 *   Content
 * </Box>
 * ```
 */
export const makeTheme = (mode: PaletteMode = 'light'): Theme => {
  const palette = mode === 'light' ? lightPalette : darkPalette;

  const themeOptions: ThemeOptions = {
    palette: {
      ...palette,
      category: categoryColors,
    },
    typography: {
      fontFamily: `"noto-sans", sans-serif`,
      fontSize: 16,
      button: {
        textTransform: 'none',
      },
    },
    components: {
      // Add component overrides if needed
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
      },
    },
  };

  return createTheme(themeOptions);
};

// ============================================
// Utility Functions
// ============================================

/**
 * Get heatmap colors based on theme mode
 * Used for task density visualization in calendar
 *
 * @param mode - Theme mode ('light' or 'dark')
 * @returns Heatmap color configuration
 *
 * @example
 * ```tsx
 * const colors = getHeatmapColors('dark');
 * const densityColor = taskCount > 10 ? colors.veryHigh : colors.medium;
 * ```
 */
export const getHeatmapColors = (mode: PaletteMode): HeatmapColors => {
  if (mode === 'dark') {
    return {
      empty: 'transparent',
      low: '#aad6daff',
      medium: '#66b8c7ff',
      high: '#34aec4ff',
      veryHigh: '#0081acff',
    };
  }

  return {
    empty: 'transparent',
    low: '#c3cef4',
    medium: '#8ea5e7',
    high: '#5078e5',
    veryHigh: '#0943e5',
  };
};

/**
 * @deprecated Use getHeatmapColors instead
 * Legacy function kept for backward compatibility
 */
export const getColors = getHeatmapColors;

/**
 * Get category color by name
 *
 * @param category - Category name
 * @returns Hex color code
 */
export const getCategoryColor = (category: keyof CategoryColors): string => {
  return categoryColors[category] || categoryColors.other;
};

/**
 * Check if a color mode is valid
 *
 * @param mode - Mode to check
 * @returns True if mode is valid
 */
export const isValidThemeMode = (mode: unknown): mode is PaletteMode => {
  return mode === 'light' || mode === 'dark';
};

// ============================================
// Theme Constants
// ============================================

/**
 * Available theme modes
 */
export const THEME_MODES = {
  LIGHT: 'light' as const,
  DARK: 'dark' as const,
};

/**
 * Default theme mode
 */
export const DEFAULT_THEME_MODE: PaletteMode = 'light';

// ============================================
// Exports
// ============================================

export type { CustomPalette, HeatmapColors, CategoryColors, PaletteMode };

export { lightPalette, darkPalette, categoryColors };

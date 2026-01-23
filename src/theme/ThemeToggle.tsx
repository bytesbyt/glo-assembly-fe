/**
 * Theme Toggle Component
 * Button component to switch between light and dark themes
 */

import { Button, Typography, useTheme } from '@mui/material';
import { Moon, Sun } from 'lucide-react';

import { useColorMode } from './themeProvider';

// ============================================
// Types
// ============================================

/**
 * Theme toggle variant types
 */
type ThemeToggleVariant = 'default' | 'sidebar';

/**
 * Theme toggle component props
 */
interface ThemeToggleProps {
  /**
   * Visual variant of the toggle button
   * - 'default': Compact icon-only button
   * - 'sidebar': Full-width button with label
   */
  variant?: ThemeToggleVariant;

  /**
   * Additional CSS class name
   */
  className?: string;

  /**
   * Accessibility label for screen readers
   */
  ariaLabel?: string;

  /**
   * Callback fired after theme change
   */
  onThemeChange?: (mode: 'light' | 'dark') => void;
}

// ============================================
// Component
// ============================================

/**
 * ThemeToggle Component
 *
 * Provides a button to toggle between light and dark themes.
 * Supports two variants:
 * - Default: Icon-only circular button
 * - Sidebar: Full-width button with icon and label
 *
 * @example
 * ```tsx
 * // Default icon button
 * <ThemeToggle />
 *
 * // Sidebar variant with callback
 * <ThemeToggle
 *   variant="sidebar"
 *   onThemeChange={(mode) => console.log('Theme changed to:', mode)}
 * />
 * ```
 */
const ThemeToggle = ({
  variant = 'default',
  className,
  ariaLabel,
  onThemeChange,
}: ThemeToggleProps) => {
  const theme = useTheme();
  const { mode, toggle } = useColorMode();

  /**
   * Handle theme toggle with optional callback
   */
  const handleToggle = () => {
    toggle();
    const newMode = mode === 'light' ? 'dark' : 'light';
    onThemeChange?.(newMode);
  };

  /**
   * Get appropriate icon based on current mode
   */
  const getIcon = (size: number) => {
    const Icon = mode === 'light' ? Moon : Sun;
    return (
      <Icon color={theme.palette.text.primary} size={size} strokeWidth={1.5} aria-hidden="true" />
    );
  };

  /**
   * Get aria label for accessibility
   */
  const getAriaLabel = () => {
    if (ariaLabel) return ariaLabel;
    return mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  };

  // Default variant: Icon-only button
  if (variant === 'default') {
    return (
      <Button
        className={className}
        disableRipple
        onClick={handleToggle}
        aria-label={getAriaLabel()}
        sx={{
          minWidth: '48px',
          height: '48px',
          padding: 0,
          borderRadius: '30px',
          transition: theme.transitions.create(['background-color', 'transform'], {
            duration: theme.transitions.duration.short,
          }),
          '&:hover': {
            transform: 'scale(1.05)',
            backgroundColor: theme.palette.action.hover,
          },
          '&:active': {
            transform: 'scale(0.95)',
          },
        }}
      >
        {getIcon(20)}
      </Button>
    );
  }

  // Sidebar variant: Full-width button with label
  return (
    <Button
      className={className}
      onClick={handleToggle}
      aria-label={getAriaLabel()}
      sx={{
        display: 'flex',
        justifyContent: 'start',
        alignItems: 'center',
        gap: '0.875rem',
        color: theme.palette.text.primary,
        padding: '8px 12px',
        marginBottom: '0.5rem',
        fontSize: '14px',
        height: '3rem',
        width: '100%',
        textTransform: 'none',
        transition: theme.transitions.create(['background-color', 'color'], {
          duration: theme.transitions.duration.short,
        }),
        '&:hover': {
          backgroundColor: theme.palette.action.hover,
        },
      }}
    >
      {getIcon(16)}
      <Typography fontSize="14px" fontWeight={500} component="span">
        {mode === 'light' ? 'Dark Mode' : 'Light Mode'}
      </Typography>
    </Button>
  );
};

// ============================================
// Exports
// ============================================

export default ThemeToggle;
export type { ThemeToggleProps, ThemeToggleVariant };

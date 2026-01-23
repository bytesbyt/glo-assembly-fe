/**
 * Register Page Component
 * Authentication page for user registration
 */

import React, { useEffect, useCallback, useMemo } from 'react';
import { Box, Link, Typography, useTheme, type Theme, type SxProps } from '@mui/material';
import { MoveLeft } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';

import { clearError } from '@/features/auth/authSlice';
import type { AppDispatch } from '@/features/store';

import RegisterForm from './components/RegisterForm';

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    minHeight: '100vh',
    background: theme.palette.background.default,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    px: '16px',
  } as SxProps<Theme>,

  contentWrapper: {
    width: '100%',
    maxWidth: 360,
  } as SxProps<Theme>,

  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: theme.palette.text.secondary,
    mb: '8px',
    transition: 'color 0.2s ease',
    '&:hover': {
      color: theme.palette.text.primary,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: 1,
    },
  } as SxProps<Theme>,

  backLinkText: {
    fontSize: 12,
    lineHeight: 1.5,
  } as SxProps<Theme>,
});

/**
 * Register Page Component
 *
 * Provides user registration interface with:
 * - Registration form with validation
 * - Google OAuth integration
 * - Navigation back to home
 * - Error state management
 * - Responsive layout
 *
 * @returns Rendered register page component
 *
 * @example
 * ```tsx
 * // In router configuration
 * <Route path="/register" element={<RegisterPage />} />
 * ```
 */
export const RegisterPage: React.FC = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Clear authentication errors on component mount
   */
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  /**
   * Handle back link click
   */
  const handleBackClick = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return (
    <Box sx={styles.container}>
      <Box sx={styles.contentWrapper}>
        {/* Back to home link */}
        <Link
          component={RouterLink}
          to="/"
          underline="none"
          sx={styles.backLink}
          onClick={handleBackClick}
          aria-label="Go back to home page"
        >
          <MoveLeft size={15} aria-hidden="true" />
          <Typography component="span" sx={styles.backLinkText}>
            Back to home
          </Typography>
        </Link>

        {/* Registration form */}
        <RegisterForm />
      </Box>
    </Box>
  );
};

// Default export for backward compatibility and lazy loading
export default RegisterPage;

/**
 * Login Form Component
 * Handles user authentication with email/password and Google OAuth
 */

import React, { useState, useCallback, useMemo, type FormEvent, type ChangeEvent } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Link,
  TextField,
  Typography,
  useTheme,
  type Theme,
  type SxProps,
} from '@mui/material';
import { useGoogleLogin, type CodeResponse } from '@react-oauth/google';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

import { clearError, googleLogin, login } from '@/features/auth/authSlice';
import type { LoginFormData, AuthFormErrors } from '@/features/auth/types';
import type { RootState, AppDispatch } from '@/features/store';
import { loginValidator } from '@/utils/validater';

/**
 * Login Form Props
 * Component accepts no props as it manages its own state
 */
interface LoginFormInternalState {
  email: string;
  password: string;
  errors: AuthFormErrors;
}

/**
 * Style configurations for the component
 */
const createStyles = (theme: Theme) => ({
  card: {
    background: theme.palette.background.paper,
    backdropFilter: 'blur(6px)',
    borderRadius: '0.75rem',
    px: '1rem',
    py: { xs: '1.25rem', md: '2rem' },
    border: `1px solid ${theme.palette.border.default}`,
  } as SxProps<Theme>,

  cardContent: {
    p: 0,
  } as SxProps<Theme>,

  headerBox: {
    textAlign: 'center',
    mb: '1.5rem',
  } as SxProps<Theme>,

  welcomeText: {
    fontSize: { xs: '1.125rem', md: '1.25rem' },
    mb: '0.25rem',
    fontWeight: 400,
    color: theme.palette.text.primary,
  } as SxProps<Theme>,

  subtitleText: {
    fontSize: { xs: '0.75rem', md: '0.875rem' },
    color: theme.palette.text.secondary,
  } as SxProps<Theme>,

  passwordField: {
    mt: '0.25rem',
  } as SxProps<Theme>,

  errorText: {
    textAlign: 'center',
    fontSize: '0.75rem',
    mt: '0.5rem',
    fontWeight: 400,
    color: theme.palette.text.error,
  } as SxProps<Theme>,

  submitButton: {
    mt: '1rem',
    height: '2rem',
    fontSize: '0.875rem',
    borderRadius: '0.625rem',
    fontWeight: 600,
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    '&:hover': { background: theme.palette.primary.main, opacity: 0.9 },
    '&.Mui-disabled': { opacity: 0.5 },
  } as SxProps<Theme>,

  dividerBox: {
    position: 'relative',
    my: '0.25rem',
  } as SxProps<Theme>,

  divider: {
    borderColor: theme.palette.border.default,
  } as SxProps<Theme>,

  dividerText: {
    padding: '0 0.5rem',
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  } as React.CSSProperties,

  googleButton: {
    mt: '0.5rem',
    height: '2rem',
    fontSize: '0.875rem',
    borderRadius: '0.5rem',
    fontWeight: 600,
    borderColor: theme.palette.border.default,
    background: theme.palette.background.default,
    color: theme.palette.text.primary,
    '&:hover': {
      background: theme.palette.background.paper,
    },
  } as SxProps<Theme>,

  signUpText: {
    textAlign: 'center',
    mt: '1rem',
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  } as SxProps<Theme>,

  signUpLink: {
    fontWeight: 600,
    color: theme.palette.text.accent,
    '&:hover': { color: theme.palette.text.primary },
  } as SxProps<Theme>,
});

/**
 * Login Form Component
 *
 * Provides user authentication through:
 * - Email and password login
 * - Google OAuth authentication
 * - Form validation with error messages
 * - Loading states during authentication
 *
 * @returns Rendered login form component
 *
 * @example
 * ```tsx
 * <LoginForm />
 * ```
 */
export const LoginForm: React.FC = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  // Redux state
  const { isLoading, error } = useSelector((state: RootState) => state.auth);

  // Component state
  const [formState, setFormState] = useState<LoginFormInternalState>({
    email: '',
    password: '',
    errors: {},
  });

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Handle email input change
   */
  const handleEmailChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setFormState((prev) => ({
      ...prev,
      email,
      errors: { ...prev.errors, email: '' }, // Clear email error on change
    }));
  }, []);

  /**
   * Handle password input change
   */
  const handlePasswordChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const password = e.target.value;
    setFormState((prev) => ({
      ...prev,
      password,
      errors: { ...prev.errors, password: '' }, // Clear password error on change
    }));
  }, []);

  /**
   * Update form errors
   */
  const setErrors = useCallback((errors: AuthFormErrors) => {
    setFormState((prev) => ({
      ...prev,
      errors,
    }));
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const { email, password } = formState;

      // Validate form data
      const loginData: LoginFormData = { email, password };
      const isValid = loginValidator({
        ...loginData,
        setErrors,
      });

      if (!isValid) return;

      // Attempt login
      const response = await dispatch(login({ email, password }));

      if (login.fulfilled.match(response)) {
        dispatch(clearError());
        navigate('/');
      }
    },
    [formState, setErrors, dispatch, navigate],
  );

  /**
   * Handle Google OAuth login
   */
  const handleGoogleLogin = useGoogleLogin({
    flow: 'auth-code',
    onSuccess: useCallback(
      async (codeResponse: CodeResponse) => {
        const response = await dispatch(googleLogin({ code: codeResponse.code }));

        if (googleLogin.fulfilled.match(response)) {
          dispatch(clearError());
          navigate('/');
        }
      },
      [dispatch, navigate],
    ),
    onError: useCallback(() => {
      setErrors({ general: 'Google login failed. Please try again.' });
    }, [setErrors]),
  });

  // Check if form can be submitted
  const canSubmit = useMemo(() => {
    return !isLoading && formState.email.length > 0 && formState.password.length > 0;
  }, [isLoading, formState.email, formState.password]);

  return (
    <Card elevation={0} sx={styles.card}>
      <CardContent sx={styles.cardContent}>
        {/* Header */}
        <Box sx={styles.headerBox}>
          <Typography sx={styles.welcomeText}>Welcome back</Typography>
          <Typography sx={styles.subtitleText}>Sign in to your Glo Assembly account</Typography>
        </Box>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <TextField
            type="text"
            placeholder="Email"
            value={formState.email}
            onChange={handleEmailChange}
            fullWidth
            required
            size="small"
            variant="outlined"
            autoComplete="email"
            error={Boolean(formState.errors.email)}
            helperText={formState.errors.email}
            disabled={isLoading}
            aria-label="Email address"
          />

          {/* Password Field */}
          <TextField
            type="password"
            placeholder="Password"
            value={formState.password}
            onChange={handlePasswordChange}
            fullWidth
            required
            size="small"
            variant="outlined"
            sx={styles.passwordField}
            error={Boolean(formState.errors.password)}
            helperText={formState.errors.password}
            disabled={isLoading}
            autoComplete="current-password"
            aria-label="Password"
          />

          {/* Error Message */}
          {error && <Typography sx={styles.errorText}>{error}</Typography>}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={!canSubmit}
            sx={styles.submitButton}
            aria-label="Sign in"
          >
            {isLoading ? 'Signing in...' : 'Sign in'}
          </Button>

          {/* Divider */}
          <Box sx={styles.dividerBox}>
            <Divider sx={styles.divider}>
              <span style={styles.dividerText}>OR CONTINUE WITH</span>
            </Divider>
          </Box>

          {/* Google Login Button */}
          <Button
            type="button"
            variant="outlined"
            fullWidth
            onClick={() => handleGoogleLogin()}
            sx={styles.googleButton}
            disabled={isLoading}
            aria-label="Continue with Google"
          >
            Continue with Google
          </Button>
        </form>

        {/* Sign Up Link */}
        <Typography component="p" sx={styles.signUpText}>
          Don&apos;t have an account?{' '}
          <Link
            component={RouterLink}
            to="/register"
            underline="none"
            sx={styles.signUpLink}
            aria-label="Sign up for an account"
          >
            Sign up
          </Link>
        </Typography>
      </CardContent>
    </Card>
  );
};

// Default export for backward compatibility
export default LoginForm;

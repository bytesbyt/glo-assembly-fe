/**
 * Register Form Component
 * Registration form with validation and Google OAuth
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

import { clearError, googleLogin, register } from '@/features/auth/authSlice';
import type { RootState, AppDispatch } from '@/features/store';
import type { RegisterErrors, RegisterValidatorParams } from '@/types/validation.types';
import { registerValidator } from '@/utils/validater';

/**
 * Register form internal state
 */
interface RegisterFormInternalState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  errors: RegisterErrors;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  card: {
    background: theme.palette.background.paper,
    backdropFilter: 'blur(6px)',
    borderRadius: '0.75rem',
    px: '1rem',
    py: { xs: '1.25rem', md: '2rem' },
    border: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
  } as SxProps<Theme>,

  cardContent: {
    p: 0,
  } as SxProps<Theme>,

  headerContainer: {
    textAlign: 'center',
    mb: '1.5rem',
  } as SxProps<Theme>,

  title: {
    fontSize: { xs: '1.125rem', md: '1.25rem' },
    mb: '0.25rem',
    fontWeight: 400,
    color: theme.palette.text.primary,
  } as SxProps<Theme>,

  subtitle: {
    fontSize: { xs: '0.75rem', md: '0.875rem' },
    color: theme.palette.text.secondary,
  } as SxProps<Theme>,

  textField: {
    mt: '0.25rem',
  } as SxProps<Theme>,

  errorMessage: {
    textAlign: 'center',
    fontSize: '0.75rem',
    mt: '0.5rem',
    fontWeight: 400,
    color: theme.palette.error.main,
  } as SxProps<Theme>,

  submitButton: {
    mt: '1rem',
    height: '2rem',
    fontSize: '0.875rem',
    borderRadius: '0.625rem',
    fontWeight: 600,
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    '&:hover': {
      background: theme.palette.primary.main,
      opacity: 0.9,
    },
    '&.Mui-disabled': {
      opacity: 0.5,
    },
  } as SxProps<Theme>,

  dividerContainer: {
    position: 'relative',
    my: '0.25rem',
  } as SxProps<Theme>,

  divider: {
    borderColor: theme.palette.border?.default || theme.palette.divider,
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
    borderColor: theme.palette.border?.default || theme.palette.divider,
    background: theme.palette.background.default,
    color: theme.palette.text.primary,
    '&:hover': {
      background: theme.palette.background.paper,
      borderColor: theme.palette.border?.default || theme.palette.divider,
    },
  } as SxProps<Theme>,

  signInText: {
    textAlign: 'center',
    mt: '1rem',
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  } as SxProps<Theme>,

  signInLink: {
    fontWeight: 600,
    color: theme.palette.primary.main,
    '&:hover': {
      color: theme.palette.text.primary,
    },
  } as SxProps<Theme>,
});

/**
 * Register Form Component
 *
 * Provides user registration interface with:
 * - Form validation for all fields
 * - Password confirmation matching
 * - Google OAuth integration
 * - Real-time error feedback
 * - Loading states
 * - Navigation to login page
 *
 * @returns Rendered register form component
 *
 * @example
 * ```tsx
 * <RegisterForm />
 * ```
 */
export const RegisterForm: React.FC = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Form state
  const [formState, setFormState] = useState<RegisterFormInternalState>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    errors: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  /**
   * Handle input field changes
   */
  const handleFieldChange = useCallback(
    (field: keyof Omit<RegisterFormInternalState, 'errors'>) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        setFormState((prev) => ({
          ...prev,
          [field]: e.target.value,
        }));
      },
    [],
  );

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const validationParams: RegisterValidatorParams = {
        name: formState.name,
        email: formState.email,
        password: formState.password,
        confirmPassword: formState.confirmPassword,
        setErrors: (errors: RegisterErrors) => {
          setFormState((prev) => ({ ...prev, errors }));
        },
      };

      const isValid = registerValidator(validationParams);
      if (!isValid) return;

      const response = await dispatch(
        register({
          name: formState.name,
          email: formState.email,
          password: formState.password,
        }),
      );

      if (register.fulfilled.match(response)) {
        dispatch(clearError());
        navigate('/login');
      }
    },
    [
      formState.name,
      formState.email,
      formState.password,
      formState.confirmPassword,
      dispatch,
      navigate,
    ],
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
  });

  /**
   * Check if form is valid for submission
   */
  const isFormValid = useMemo(() => {
    return Boolean(
      formState.name && formState.email && formState.password && formState.confirmPassword,
    );
  }, [formState.name, formState.email, formState.password, formState.confirmPassword]);

  return (
    <Card elevation={0} sx={styles.card}>
      <CardContent sx={styles.cardContent}>
        {/* Header */}
        <Box sx={styles.headerContainer}>
          <Typography sx={styles.title}>Create account</Typography>
          <Typography sx={styles.subtitle}>Join Glo Assembly to organize your thoughts</Typography>
        </Box>

        {/* Registration Form */}
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <TextField
            type="text"
            placeholder="Name"
            value={formState.name}
            onChange={handleFieldChange('name')}
            fullWidth
            required
            size="small"
            variant="outlined"
            error={Boolean(formState.errors.name)}
            helperText={formState.errors.name}
            autoComplete="name"
            inputProps={{
              'aria-label': 'Name',
            }}
          />

          {/* Email Field */}
          <TextField
            type="email"
            placeholder="Email"
            value={formState.email}
            onChange={handleFieldChange('email')}
            fullWidth
            required
            size="small"
            variant="outlined"
            autoComplete="email"
            sx={styles.textField}
            error={Boolean(formState.errors.email)}
            helperText={formState.errors.email}
            inputProps={{
              'aria-label': 'Email',
            }}
          />

          {/* Password Field */}
          <TextField
            type="password"
            placeholder="Password"
            value={formState.password}
            onChange={handleFieldChange('password')}
            fullWidth
            required
            size="small"
            variant="outlined"
            autoComplete="new-password"
            sx={styles.textField}
            error={Boolean(formState.errors.password)}
            helperText={formState.errors.password}
            inputProps={{
              'aria-label': 'Password',
            }}
          />

          {/* Confirm Password Field */}
          <TextField
            type="password"
            placeholder="Confirm Password"
            value={formState.confirmPassword}
            onChange={handleFieldChange('confirmPassword')}
            fullWidth
            required
            size="small"
            variant="outlined"
            autoComplete="new-password"
            sx={styles.textField}
            error={Boolean(formState.errors.confirmPassword)}
            helperText={formState.errors.confirmPassword}
            inputProps={{
              'aria-label': 'Confirm Password',
            }}
          />

          {/* Error Message */}
          {error && <Typography sx={styles.errorMessage}>{error}</Typography>}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isLoading || !isFormValid}
            sx={styles.submitButton}
            aria-label={isLoading ? 'Signing up...' : 'Sign up'}
          >
            {isLoading ? 'Signing up...' : 'Sign up'}
          </Button>

          {/* Divider */}
          <Box sx={styles.dividerContainer}>
            <Divider sx={styles.divider}>
              <span style={styles.dividerText}>OR CONTINUE WITH</span>
            </Divider>
          </Box>

          {/* Google OAuth Button */}
          <Button
            type="button"
            variant="outlined"
            fullWidth
            onClick={() => handleGoogleLogin()}
            sx={styles.googleButton}
            aria-label="Continue with Google"
          >
            Continue with Google
          </Button>
        </form>

        {/* Sign In Link */}
        <Typography component="p" sx={styles.signInText}>
          Already have an account?{' '}
          <Link
            component={RouterLink}
            to="/login"
            underline="none"
            sx={styles.signInLink}
            aria-label="Sign in to existing account"
          >
            Sign in
          </Link>
        </Typography>
      </CardContent>
    </Card>
  );
};

// Default export for backward compatibility
export default RegisterForm;

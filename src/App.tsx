/**
 * Root Application Component
 * Main app component that sets up providers and routing
 */

import { Suspense, useEffect } from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';

import ErrorBoundary from '@/components/ErrorBoundary';
import LoadingScreen from '@/components/LoadingScreen';
import { hydrate } from '@/features/auth/authSlice';
import { useAppDispatch } from '@/hooks/redux';
import AppRouter from '@/routes/AppRouter';
import ThemeRegistry from '@/theme/themeProvider';

/**
 * Check if Google Client ID is configured
 */
const getGoogleClientId = (): string => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (!clientId) {
    console.warn(
      'Google OAuth Client ID not configured. Set VITE_GOOGLE_CLIENT_ID in your .env file',
    );
    return '';
  }

  return clientId;
};

/**
 * Main Application Component
 *
 * Responsibilities:
 * - Initialize authentication state on mount
 * - Provide theme context to entire app
 * - Configure Google OAuth provider
 * - Set up routing
 */
const App = () => {
  // Use typed dispatch hook for better type safety
  const dispatch = useAppDispatch();
  const googleClientId = getGoogleClientId();

  /**
   * Hydrate authentication state on app mount
   * Checks for existing session/token and restores user state
   */
  useEffect(() => {
    const initializeAuth = async (): Promise<void> => {
      try {
        // Dispatch the hydrate action and wait for completion
        const result = await dispatch(hydrate()).unwrap();

        if (import.meta.env.DEV && result) {
          console.debug('Session restored successfully', result);
        }
      } catch (error) {
        // Silent fail - expected when no token exists
        if (import.meta.env.DEV) {
          console.debug('No active session found:', error);
        }
      }
    };

    void initializeAuth(); // void to handle floating promise
  }, [dispatch]);

  return (
    <ErrorBoundary>
      <ThemeRegistry>
        <Suspense fallback={<LoadingScreen message="Loading Glo Assembly..." />}>
          {googleClientId ? (
            <GoogleOAuthProvider clientId={googleClientId}>
              <AppRouter />
            </GoogleOAuthProvider>
          ) : (
            // Fallback: render app without Google OAuth
            <AppRouter />
          )}
        </Suspense>
      </ThemeRegistry>
    </ErrorBoundary>
  );
};

// Default export for lazy loading and code splitting
export default App;

// Named export for testing
export { App };

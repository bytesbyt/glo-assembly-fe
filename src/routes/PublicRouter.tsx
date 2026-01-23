/**
 * Public Router Component
 * Route guard that restricts authenticated users from accessing public routes
 */

import { Navigate, Outlet, useLocation } from 'react-router-dom';

import LoadingScreen from '@/components/LoadingScreen';
import { useAppSelector } from '@/hooks/redux';

// ============================================
// Types
// ============================================

/**
 * Public router props
 */
interface PublicRouterProps {
  /**
   * Path to redirect authenticated users to
   * @default "/"
   */
  redirectTo?: string;

  /**
   * Whether to show loading screen while checking authentication
   * @default true
   */
  showLoadingScreen?: boolean;

  /**
   * Custom loading component
   */
  loadingComponent?: React.ComponentType;

  /**
   * Callback fired when authenticated user is redirected
   */
  onRedirect?: (from: string, to: string) => void;

  /**
   * Whether to allow authenticated users to stay on the page
   * Useful for pages like "pricing" that both authenticated and unauthenticated users can view
   * @default false
   */
  allowAuthenticated?: boolean;
}

/**
 * Route metadata that can be passed via state
 */
interface RouteState {
  from?: string;
  message?: string;
}

// ============================================
// Component
// ============================================

/**
 * PublicRouter Component
 *
 * A route guard that manages access to public routes (login, register, etc.).
 * Redirects authenticated users to the main app or specified path.
 *
 * Features:
 * - Automatic redirect for authenticated users
 * - Loading state handling during auth check
 * - Preserves intended destination after login
 * - Flexible configuration options
 *
 * @example
 * ```tsx
 * // Basic usage in route configuration
 * <Route element={<PublicRouter />}>
 *   <Route path="/login" element={<LoginPage />} />
 *   <Route path="/register" element={<RegisterPage />} />
 * </Route>
 *
 * // With custom configuration
 * <Route element={
 *   <PublicRouter
 *     redirectTo="/dashboard"
 *     onRedirect={(from, to) => console.log(`Redirecting from ${from} to ${to}`)}
 *   />
 * }>
 *   <Route path="/login" element={<LoginPage />} />
 * </Route>
 *
 * // Allow authenticated users (e.g., for marketing pages)
 * <Route element={<PublicRouter allowAuthenticated />}>
 *   <Route path="/pricing" element={<PricingPage />} />
 * </Route>
 * ```
 */
const PublicRouter = ({
  redirectTo = '/',
  showLoadingScreen = true,
  loadingComponent: LoadingComponent,
  onRedirect,
  allowAuthenticated = false,
}: PublicRouterProps = {}) => {
  // Get authentication state from Redux
  const { user, isLoading } = useAppSelector((state) => ({
    user: state.auth.user,
    isLoading: state.auth.isLoading,
  }));

  // Get current location for redirect callback
  const location = useLocation();

  // Show loading screen while checking authentication
  if (isLoading && showLoadingScreen) {
    if (LoadingComponent) {
      return <LoadingComponent />;
    }
    return <LoadingScreen message="Checking authentication..." fullScreen />;
  }

  // If user is authenticated and not allowed on public routes
  if (user && !allowAuthenticated) {
    // Call redirect callback if provided
    if (onRedirect) {
      onRedirect(location.pathname, redirectTo);
    }

    // Get the originally requested path from location state
    const state = location.state as RouteState | null;
    const destination = state?.from || redirectTo;

    // Redirect to the appropriate destination
    return (
      <Navigate
        to={destination}
        replace
        state={{
          message: 'You are already logged in',
          from: location.pathname,
        }}
      />
    );
  }

  // Render child routes (public pages)
  return <Outlet />;
};

// ============================================
// Hooks
// ============================================

/**
 * Custom hook to check if current route is public
 * Useful for conditional rendering in components
 *
 * @example
 * ```tsx
 * const isPublicRoute = useIsPublicRoute();
 *
 * if (isPublicRoute) {
 *   return <PublicHeader />;
 * }
 * ```
 */
export const useIsPublicRoute = (): boolean => {
  const { user } = useAppSelector((state) => state.auth);
  const location = useLocation();

  // Define public route patterns
  const publicRoutePaths = [
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    '/pricing',
    '/about',
  ];

  // Check if current path is a public route
  const isPublicPath = publicRoutePaths.some((path) => location.pathname.startsWith(path));

  return !user && isPublicPath;
};

/**
 * Custom hook to get redirect path after login
 * Retrieves the intended destination from location state
 *
 * @example
 * ```tsx
 * const redirectPath = useRedirectAfterLogin();
 * // After successful login
 * navigate(redirectPath);
 * ```
 */
export const useRedirectAfterLogin = (): string => {
  const location = useLocation();
  const state = location.state as RouteState | null;

  // Return the 'from' path if it exists, otherwise default to home
  return state?.from || '/';
};

// ============================================
// Utility Functions
// ============================================

/**
 * Check if a path requires authentication
 * @param path - The route path to check
 * @returns Whether the path requires authentication
 */
export const isProtectedRoute = (path: string): boolean => {
  const publicPaths = [
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/verify-email',
  ];

  return !publicPaths.some((publicPath) => path.startsWith(publicPath));
};

/**
 * Get appropriate redirect path based on user role
 * @param userRole - The user's role
 * @returns The redirect path
 */
export const getRoleBasedRedirect = (userRole?: string): string => {
  switch (userRole) {
    case 'admin':
      return '/admin/dashboard';
    case 'manager':
      return '/manager/overview';
    case 'user':
    default:
      return '/dashboard';
  }
};

// ============================================
// Exports
// ============================================

export default PublicRouter;
export type { PublicRouterProps, RouteState };

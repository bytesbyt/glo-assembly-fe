/**
 * Private Route Component
 * Route guard that protects authenticated routes from unauthorized access
 */

import { Navigate, Outlet, useLocation } from 'react-router-dom';

import LoadingScreen from '@/components/LoadingScreen';
import { useAppSelector } from '@/hooks/redux';

// ============================================
// Types
// ============================================

/**
 * Private route props
 */
interface PrivateRouteProps {
  /**
   * Path to redirect unauthenticated users to
   * @default "/login"
   */
  redirectTo?: string;

  /**
   * Minimum required role to access the route
   * If specified, users without this role will be redirected
   */
  requiredRole?: string | string[];

  /**
   * Path to redirect users without required role
   * @default "/unauthorized"
   */
  roleRedirectTo?: string;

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
   * Callback fired when unauthenticated user is redirected
   */
  onUnauthenticatedRedirect?: (from: string, to: string) => void;

  /**
   * Callback fired when user lacks required role
   */
  onUnauthorizedRedirect?: (from: string, to: string, userRole?: string) => void;

  /**
   * Whether to preserve the attempted route for redirect after login
   * @default true
   */
  preserveLocation?: boolean;

  /**
   * Custom authorization check function
   * Return true to allow access, false to deny
   */
  customAuthorization?: (user: any) => boolean;
}

/**
 * Route state for navigation
 */
interface RouteState {
  from?: string;
  message?: string;
  requiredRole?: string | string[];
}

// ============================================
// Component
// ============================================

/**
 * PrivateRoute Component
 *
 * A route guard that manages access to protected routes.
 * Redirects unauthenticated users to login and handles role-based access control.
 *
 * Features:
 * - Authentication enforcement
 * - Role-based access control (RBAC)
 * - Loading state handling during auth check
 * - Preserves attempted destination for post-login redirect
 * - Custom authorization logic support
 * - Flexible configuration options
 *
 * @example
 * ```tsx
 * // Basic usage in route configuration
 * <Route element={<PrivateRoute />}>
 *   <Route path="/dashboard" element={<Dashboard />} />
 *   <Route path="/profile" element={<Profile />} />
 * </Route>
 *
 * // With role-based access control
 * <Route element={
 *   <PrivateRoute
 *     requiredRole="admin"
 *     roleRedirectTo="/unauthorized"
 *   />
 * }>
 *   <Route path="/admin" element={<AdminPanel />} />
 * </Route>
 *
 * // With multiple allowed roles
 * <Route element={
 *   <PrivateRoute
 *     requiredRole={["admin", "manager"]}
 *     onUnauthorizedRedirect={(from, to, role) =>
 *       console.log(`User with role ${role} denied access to ${from}`)
 *     }
 *   />
 * }>
 *   <Route path="/management" element={<ManagementDashboard />} />
 * </Route>
 *
 * // With custom authorization logic
 * <Route element={
 *   <PrivateRoute
 *     customAuthorization={(user) =>
 *       user.subscription === 'premium' && user.emailVerified
 *     }
 *   />
 * }>
 *   <Route path="/premium" element={<PremiumFeatures />} />
 * </Route>
 * ```
 */
const PrivateRoute = ({
  redirectTo = '/login',
  requiredRole,
  roleRedirectTo = '/unauthorized',
  showLoadingScreen = true,
  loadingComponent: LoadingComponent,
  onUnauthenticatedRedirect,
  onUnauthorizedRedirect,
  preserveLocation = true,
  customAuthorization,
}: PrivateRouteProps = {}) => {
  // Get authentication state from Redux
  const { user, isLoading } = useAppSelector((state) => ({
    user: state.auth.user,
    isLoading: state.auth.isLoading,
  }));

  // Get current location for redirect state
  const location = useLocation();

  // Show loading screen while checking authentication
  if (isLoading && showLoadingScreen) {
    if (LoadingComponent) {
      return <LoadingComponent />;
    }
    return <LoadingScreen message="Verifying access..." fullScreen />;
  }

  // Check if user is authenticated
  if (!user) {
    // Call redirect callback if provided
    if (onUnauthenticatedRedirect) {
      onUnauthenticatedRedirect(location.pathname, redirectTo);
    }

    // Redirect to login with return path
    return (
      <Navigate
        to={redirectTo}
        replace
        state={
          preserveLocation
            ? {
                from: location.pathname,
                message: 'Please log in to continue',
              }
            : undefined
        }
      />
    );
  }

  // Check custom authorization if provided
  if (customAuthorization && !customAuthorization(user)) {
    // Call unauthorized callback if provided
    if (onUnauthorizedRedirect) {
      onUnauthorizedRedirect(location.pathname, roleRedirectTo, user.level);
    }

    return (
      <Navigate
        to={roleRedirectTo}
        replace
        state={{
          from: location.pathname,
          message: 'You do not have permission to access this resource',
        }}
      />
    );
  }

  // Check role-based access if required
  if (requiredRole) {
    const userRole = user.level;
    const hasRequiredRole = Array.isArray(requiredRole)
      ? requiredRole.includes(userRole)
      : userRole === requiredRole;

    if (!hasRequiredRole) {
      // Call unauthorized callback if provided
      if (onUnauthorizedRedirect) {
        onUnauthorizedRedirect(location.pathname, roleRedirectTo, userRole);
      }

      return (
        <Navigate
          to={roleRedirectTo}
          replace
          state={{
            from: location.pathname,
            message: `This page requires ${Array.isArray(requiredRole) ? 'one of these roles' : 'role'}: ${Array.isArray(requiredRole) ? requiredRole.join(', ') : requiredRole}`,
            requiredRole,
          }}
        />
      );
    }
  }

  // User is authenticated and authorized - render child routes
  return <Outlet />;
};

// ============================================
// Hooks
// ============================================

/**
 * Custom hook to check if user has a specific role
 *
 * @example
 * ```tsx
 * const isAdmin = useHasRole('admin');
 * const isManager = useHasRole(['admin', 'manager']);
 *
 * if (isAdmin) {
 *   return <AdminFeatures />;
 * }
 * ```
 */
export const useHasRole = (role: string | string[]): boolean => {
  const user = useAppSelector((state) => state.auth.user);

  if (!user) return false;

  const userRole = user.level;
  return Array.isArray(role) ? role.includes(userRole) : userRole === role;
};

/**
 * Custom hook to check if user has permission for a specific action
 *
 * Note: Permissions are not currently implemented in the User model.
 * This hook returns false until permissions are added to the User interface.
 *
 * @example
 * ```tsx
 * const canEdit = useHasPermission('posts.edit');
 * const canDelete = useHasPermission(['posts.delete', 'admin.all']);
 * ```
 */
export const useHasPermission = (_permission: string | string[]): boolean => {
  const user = useAppSelector((state) => state.auth.user);

  if (!user) return false;

  // TODO: Implement permissions when User model includes permissions property
  return false;
};

/**
 * Custom hook to get user's authentication status
 *
 * @example
 * ```tsx
 * const { isAuthenticated, isLoading, user } = useAuthStatus();
 *
 * if (isLoading) return <LoadingScreen />;
 * if (!isAuthenticated) return <LoginPrompt />;
 * ```
 */
export const useAuthStatus = () => {
  const { user, isLoading } = useAppSelector((state) => state.auth);

  return {
    isAuthenticated: Boolean(user),
    isLoading,
    user,
  };
};

/**
 * Custom hook to check if current user can access a specific route
 *
 * @example
 * ```tsx
 * const canAccessAdmin = useCanAccessRoute('/admin', 'admin');
 * const canAccessPremium = useCanAccessRoute('/premium', undefined, (user) =>
 *   user.subscription === 'premium'
 * );
 * ```
 */
export const useCanAccessRoute = (
  path: string,
  requiredRole?: string | string[],
  customCheck?: (user: any) => boolean,
): boolean => {
  const user = useAppSelector((state) => state.auth.user);

  // Not authenticated
  if (!user) return false;

  // Check custom authorization
  if (customCheck && !customCheck(user)) {
    return false;
  }

  // Check role requirement
  if (requiredRole) {
    const userRole = user.level;
    const hasRole = Array.isArray(requiredRole)
      ? requiredRole.includes(userRole)
      : userRole === requiredRole;

    if (!hasRole) return false;
  }

  return true;
};

// ============================================
// Utility Functions
// ============================================

/**
 * Check if a user has sufficient privileges
 * @param user - The user object
 * @param requiredRole - Required role(s)
 * @returns Whether the user has sufficient privileges
 */
export const hasPrivileges = (user: any, requiredRole: string | string[]): boolean => {
  if (!user?.level) return false;

  return Array.isArray(requiredRole)
    ? requiredRole.includes(user.level)
    : user.level === requiredRole;
};

/**
 * Get appropriate error message for unauthorized access
 * @param requiredRole - The required role(s)
 * @param userRole - The user's current role
 * @returns Error message
 */
export const getUnauthorizedMessage = (
  requiredRole?: string | string[],
  userRole?: string,
): string => {
  if (!requiredRole) {
    return 'You do not have permission to access this resource';
  }

  const roleText = Array.isArray(requiredRole)
    ? `one of these roles: ${requiredRole.join(', ')}`
    : `role: ${requiredRole}`;

  if (userRole) {
    return `Your current role (${userRole}) does not have access. This resource requires ${roleText}`;
  }

  return `This resource requires ${roleText}`;
};

/**
 * Role hierarchy for permission checking
 * Higher roles inherit permissions from lower roles
 */
export const ROLE_HIERARCHY = {
  admin: ['admin', 'manager', 'user'],
  manager: ['manager', 'user'],
  user: ['user'],
} as const;

// Extract all possible role values from the hierarchy
type RoleValue = (typeof ROLE_HIERARCHY)[keyof typeof ROLE_HIERARCHY][number];

/**
 * Check if a role has access based on hierarchy
 * @param userRole - The user's role
 * @param requiredRole - The required role
 * @returns Whether the user's role has access
 */
export const checkRoleHierarchy = (userRole: string, requiredRole: string): boolean => {
  const hierarchy = ROLE_HIERARCHY[userRole as keyof typeof ROLE_HIERARCHY];
  if (!hierarchy) return false;
  return (hierarchy as readonly RoleValue[]).includes(requiredRole as RoleValue);
};

// ============================================
// Exports
// ============================================

export default PrivateRoute;
export type { PrivateRouteProps, RouteState };

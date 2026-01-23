/**
 * App Router Component
 * Main routing configuration for the application
 */

import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Route Guards
import LoadingScreen from '@/components/LoadingScreen';
import AppLayout from '@/layout/AppLayout';
import type { BreadcrumbItem } from '@/types/component.types';

import PrivateRoute from './PrivateRoute';
import PublicRouter from './PublicRouter';

// ============================================
// Breadcrumb Support
// ============================================

/**
 * Generate breadcrumb items from path
 */
// BreadcrumbItem type is imported from component.types

// Layout Components
// @ts-ignore - Will be converted to TypeScript later

// Loading Component

// ============================================
// Lazy-loaded Page Components
// ============================================

// Auth Pages
const LoginPage = lazy(() =>
  import('@/pages/AuthPage/LoginPage/LoginPage').then((module) => ({ default: module.default })),
);

const RegisterPage = lazy(() =>
  import('@/pages/AuthPage/RegisterPage/RegisterPage').then((module) => ({
    default: module.default,
  })),
);

// Protected Pages
const LandingPage = lazy(() =>
  import('@/pages/LandingPage/LandingPage').then((module) => ({ default: module.default })),
);

const CalendarPage = lazy(() =>
  import('@/pages/CalendarPage/CalendarPage').then((module) => ({ default: module.default })),
);

const CollectionPage = lazy(() =>
  import('@/pages/CollectionPage/CollectionPage').then((module) => ({ default: module.default })),
);

// ============================================
// Types
// ============================================

/**
 * Route configuration type
 */
interface RouteConfig {
  path: string;
  element: React.ReactNode;
  children?: RouteConfig[];
  index?: boolean;
  protected?: boolean;
  requiredRole?: string | string[];
}

/**
 * App router props (for future extensibility)
 */
interface AppRouterProps {
  /**
   * Base path for the router
   */
  basename?: string;

  /**
   * Custom loading component for lazy-loaded routes
   */
  loadingComponent?: React.ComponentType;

  /**
   * Custom 404 component
   */
  notFoundComponent?: React.ComponentType;

  /**
   * Callback when route changes
   */
  onRouteChange?: (path: string) => void;
}

// ============================================
// Loading Components
// ============================================

/**
 * Page loading component for lazy-loaded routes
 */
const PageLoader = () => <LoadingScreen message="Loading page..." fullScreen={false} />;

/**
 * 404 Not Found component
 */
const NotFoundPage = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '2rem',
    }}
  >
    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</h1>
    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Page Not Found</h2>
    <p style={{ marginBottom: '2rem', color: '#666' }}>
      The page you&apos;re looking for doesn&apos;t exist or has been moved.
    </p>
    <a
      href="/"
      style={{
        color: '#8EA5E7',
        textDecoration: 'none',
        fontSize: '1.1rem',
      }}
    >
      ← Go back home
    </a>
  </div>
);

/**
 * Unauthorized access page
 */
const UnauthorizedPage = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '2rem',
    }}
  >
    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>403</h1>
    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Access Denied</h2>
    <p style={{ marginBottom: '2rem', color: '#666' }}>
      You don&apos;t have permission to access this resource.
    </p>
    <a
      href="/"
      style={{
        color: '#8EA5E7',
        textDecoration: 'none',
        fontSize: '1.1rem',
      }}
    >
      ← Go back home
    </a>
  </div>
);

// ============================================
// Component
// ============================================

/**
 * AppRouter Component
 *
 * Main routing configuration for the Glo Assembly application.
 * Handles public/private route separation and lazy loading.
 *
 * Features:
 * - Lazy loading for all page components
 * - Public/Private route separation
 * - Nested routing with layout components
 * - 404 handling
 * - Role-based access control ready
 *
 * Route Structure:
 * - /login (public)
 * - /register (public)
 * - / (landing page)
 * - /calendar (private)
 * - /collections (private)
 * - /unauthorized (403 page)
 * - /* (404 page)
 *
 * @example
 * ```tsx
 * // In App.tsx
 * <BrowserRouter>
 *   <AppRouter />
 * </BrowserRouter>
 *
 * // With custom props
 * <AppRouter
 *   loadingComponent={CustomLoader}
 *   onRouteChange={(path) => analytics.track('route_change', { path })}
 * />
 * ```
 */
const AppRouter = ({
  loadingComponent: CustomLoader,
  notFoundComponent: CustomNotFound,
  onRouteChange,
}: AppRouterProps = {}) => {
  const LoaderComponent = CustomLoader || PageLoader;
  const NotFoundComponent = CustomNotFound || NotFoundPage;

  // Track route changes if callback provided
  if (onRouteChange) {
    // This would be integrated with useEffect and useLocation
    // Currently kept simple for the conversion
  }

  return (
    <Suspense fallback={<LoaderComponent />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRouter />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Main App Layout */}
        <Route path="/" element={<AppLayout />}>
          {/* Landing Page (Public but within layout) */}
          <Route index element={<LandingPage />} />

          {/* Private Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="collections" element={<CollectionPage />} />
          </Route>

          {/* Admin Routes (Example for future) */}
          {/* <Route element={<PrivateRoute requiredRole="admin" />}>
            <Route path="admin">
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Route> */}
        </Route>

        {/* Error Pages */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFoundComponent />} />
      </Routes>
    </Suspense>
  );
};

// ============================================
// Route Configuration Helpers
// ============================================

/**
 * Get all route paths for sitemap generation
 */
export const getAllRoutePaths = (): string[] => {
  return ['/', '/login', '/register', '/calendar', '/collections', '/unauthorized'];
};

/**
 * Get public route paths
 */
export const getPublicRoutePaths = (): string[] => {
  return ['/login', '/register'];
};

/**
 * Get private route paths
 */
export const getPrivateRoutePaths = (): string[] => {
  return ['/calendar', '/collections'];
};

/**
 * Check if a path requires authentication
 */
export const requiresAuth = (path: string): boolean => {
  const privateRoutes = getPrivateRoutePaths();
  return privateRoutes.some((route) => path.startsWith(route));
};

/**
 * Get route metadata for navigation
 */
export interface RouteMetadata {
  path: string;
  title: string;
  icon?: string;
  requiresAuth: boolean;
  requiredRole?: string;
  showInNav: boolean;
}

export const routeMetadata: RouteMetadata[] = [
  {
    path: '/',
    title: 'Home',
    requiresAuth: false,
    showInNav: true,
  },
  {
    path: '/calendar',
    title: 'Calendar',
    requiresAuth: true,
    showInNav: true,
  },
  {
    path: '/collections',
    title: 'Collections',
    requiresAuth: true,
    showInNav: true,
  },
  {
    path: '/login',
    title: 'Login',
    requiresAuth: false,
    showInNav: false,
  },
  {
    path: '/register',
    title: 'Register',
    requiresAuth: false,
    showInNav: false,
  },
];

/**
 * Get navigation items for the current user
 */
export const getNavigationItems = (isAuthenticated: boolean): RouteMetadata[] => {
  return routeMetadata.filter((route) => {
    // Show route in navigation
    if (!route.showInNav) return false;

    // Check authentication requirement
    if (route.requiresAuth && !isAuthenticated) return false;

    return true;
  });
};

export const getBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  const paths = pathname.split('/').filter(Boolean);
  const breadcrumbs: BreadcrumbItem[] = [{ label: 'Home', href: '/' }];

  let currentPath = '';
  paths.forEach((path) => {
    currentPath += `/${path}`;
    const route = routeMetadata.find((r) => r.path === currentPath);

    if (route) {
      breadcrumbs.push({
        label: route.title,
        href: currentPath,
      });
    } else {
      // Capitalize first letter for unknown routes
      const label = path.charAt(0).toUpperCase() + path.slice(1);
      breadcrumbs.push({
        label,
        href: currentPath,
      });
    }
  });

  return breadcrumbs;
};

// ============================================
// Exports
// ============================================

export default AppRouter;
export type { AppRouterProps, RouteConfig };

export { NotFoundPage, UnauthorizedPage, PageLoader };

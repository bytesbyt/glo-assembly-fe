/**
 * App Layout Component
 * Main application layout wrapper with navigation components
 */

import React, { useMemo } from 'react';
import { Box, type Theme, type SxProps } from '@mui/material';
import { Outlet } from 'react-router-dom';

import ToastMessage from '@/features/toast/ToastMessage';

import LeftNavigation from './components/LeftNavigation';
import TopNavigation from './components/TopNavigation';
import Footer from './Footer';

/**
 * Style configurations
 */
const createStyles = () => ({
  rootContainer: {
    display: 'flex',
    minHeight: '100vh',
  } as SxProps<Theme>,

  mainContainer: {
    position: 'relative',
    marginLeft: { xs: 0, md: '80px' },
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'transparent',
  } as SxProps<Theme>,

  contentContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
    flex: 1,
    overflow: 'hidden',
  } as SxProps<Theme>,
});

/**
 * App Layout Component
 *
 * Provides the main application layout structure with:
 * - Toast notifications
 * - Left navigation sidebar
 * - Top navigation header
 * - Content area with React Router outlet
 * - Footer component
 *
 * The layout is responsive:
 * - Mobile: Full-width with drawer navigation
 * - Desktop: Fixed sidebar with margin offset
 *
 * @returns Rendered app layout component
 *
 * @example
 * ```tsx
 * // In router configuration
 * <Route element={<AppLayout />}>
 *   <Route path="/" element={<HomePage />} />
 *   <Route path="/collections" element={<CollectionPage />} />
 * </Route>
 * ```
 */
export const AppLayout: React.FC = () => {
  // Memoized styles
  const styles = useMemo(() => createStyles(), []);

  return (
    <>
      {/* Global toast notifications */}
      <ToastMessage />

      {/* Main layout container */}
      <Box sx={styles.rootContainer}>
        {/* Left sidebar navigation */}
        <LeftNavigation />

        {/* Main content area */}
        <Box sx={styles.mainContainer}>
          {/* Top navigation header */}
          <TopNavigation />

          {/* Content outlet for nested routes */}
          <Box sx={styles.contentContainer} component="main" role="main" aria-label="Main content">
            <Outlet />
          </Box>

          {/* Footer */}
          <Footer />
        </Box>
      </Box>
    </>
  );
};

// Default export for backward compatibility
export default AppLayout;

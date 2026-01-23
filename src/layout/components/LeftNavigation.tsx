/**
 * Left Navigation Component
 * Fixed sidebar navigation with icon-based menu items
 */

import React, { useMemo, useCallback } from 'react';
import { Box, Button, Tooltip, useTheme, type Theme, type SxProps } from '@mui/material';
import { FolderOpen, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import LogoDark from '../../assets/logo.png';
import LogoLight from '../../assets/tm_side_white.png';

/**
 * Navigation item configuration
 */
interface NavigationItem {
  id: string;
  title: string;
  path: string;
  icon: React.ReactElement;
  ariaLabel: string;
}

/**
 * Props for navigation button
 */
interface NavButtonProps {
  item: NavigationItem;
  onClick: () => void;
  theme: Theme;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    position: 'fixed',
    width: '80px',
    height: '100vh',
    display: { xs: 'none', md: 'flex' },
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'start',
    gap: 4,
    background: theme.palette.background.paper,
    boxShadow: 1,
    borderRight: `1px solid ${theme.palette.border.default}`,
    zIndex: 999,
  } as SxProps<Theme>,

  logoButton: {
    padding: 0,
    marginTop: 7,
    marginBottom: 1.5,
    minWidth: 'auto',
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: 1,
    },
  } as SxProps<Theme>,

  navButton: {
    padding: 0,
    color: theme.palette.text.primary,
    minWidth: 'auto',
    '&:hover': {
      backgroundColor: 'transparent',
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: 1,
    },
  } as SxProps<Theme>,

  tooltip: {
    '& .MuiTooltip-tooltip': {
      backgroundColor:
        theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[700],
      color: theme.palette.common.white,
      fontSize: '12px',
      fontWeight: 500,
      padding: '6px 12px',
      borderRadius: '6px',
    },
    '& .MuiTooltip-arrow': {
      color: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[700],
    },
  } as SxProps<Theme>,

  logoImage: {
    width: 24,
    height: 'auto',
  } as React.CSSProperties,
});

/**
 * Navigation Button Component
 */
const NavButton: React.FC<NavButtonProps> = React.memo(({ item, onClick, theme }) => {
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Tooltip title={item.title} placement="right" arrow sx={styles.tooltip}>
      <Button disableRipple onClick={onClick} sx={styles.navButton} aria-label={item.ariaLabel}>
        {item.icon}
      </Button>
    </Tooltip>
  );
});

NavButton.displayName = 'NavButton';

/**
 * Left Navigation Component
 *
 * Provides fixed sidebar navigation with:
 * - Logo/home button
 * - Collections navigation
 * - Calendar navigation
 * - Dark/light theme awareness
 * - Responsive design (hidden on mobile)
 *
 * @returns Rendered left navigation component
 *
 * @example
 * ```tsx
 * <LeftNavigation />
 * ```
 */
export const LeftNavigation: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isDarkMode = theme.palette.mode === 'dark';

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Navigation items configuration
  const navigationItems: NavigationItem[] = useMemo(
    () => [
      {
        id: 'collections',
        title: 'Collections',
        path: '/collections',
        icon: <FolderOpen size={23} />,
        ariaLabel: 'Go to Collections',
      },
      {
        id: 'calendar',
        title: 'Calendar',
        path: '/calendar',
        icon: <Calendar size={23} />,
        ariaLabel: 'Go to Calendar',
      },
    ],
    [],
  );

  /**
   * Handle navigation to home
   */
  const handleHomeClick = useCallback(() => {
    navigate('/');
  }, [navigate]);

  /**
   * Handle navigation item click
   */
  const handleNavItemClick = useCallback(
    (path: string) => {
      navigate(path);
    },
    [navigate],
  );

  /**
   * Get logo source based on theme
   */
  const logoSrc = useMemo(() => {
    return isDarkMode ? LogoLight : LogoDark;
  }, [isDarkMode]);

  return (
    <Box sx={styles.container}>
      {/* Logo/Home Button */}
      <Button
        onClick={handleHomeClick}
        aria-label="Go to home"
        disableRipple
        sx={styles.logoButton}
      >
        <img src={logoSrc} alt="Glo Assembly Logo" style={styles.logoImage} />
      </Button>

      {/* Navigation Items */}
      {navigationItems.map((item) => (
        <NavButton
          key={item.id}
          item={item}
          onClick={() => handleNavItemClick(item.path)}
          theme={theme}
        />
      ))}
    </Box>
  );
};

// Default export for backward compatibility
export default LeftNavigation;

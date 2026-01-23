/**
 * Top Navigation Component
 * Responsive navigation bar with drawer for mobile and fixed header
 */

import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Button, Drawer, Typography, Box, useTheme, type Theme, type SxProps } from '@mui/material';
import { FolderOpen, Calendar, User, AlignJustify, X, LogOut } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import { logout } from '@/features/auth/authSlice';
import type { RootState, AppDispatch } from '@/features/store';
import type { User as UserType } from '@/models/user.model';
import ThemeToggle from '@/theme/ThemeToggle';

import ProfileMenu from './ProfileMenu';
import UserInfoModal from './UserInfoModal';
import Logo from '../../assets/logo.png';
import LogoWhite from '../../assets/tm_side_white.png';

/**
 * Navigation item configuration
 */
interface NavigationItem {
  id: string;
  label: string;
  icon: React.ReactElement;
  onClick: () => void;
}

/**
 * Drawer content props
 */
interface DrawerContentProps {
  theme: Theme;
  user: UserType | null;
  navigate: (path: string) => void;
  dispatch: AppDispatch;
  onClose: () => void;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme, hasScrolled: boolean) => ({
  mobileHeader: {
    display: { xs: 'flex', md: 'none' },
    justifyContent: 'end',
    alignItems: 'center',
    position: 'fixed',
    backgroundColor: hasScrolled
      ? theme.palette.mode === 'dark'
        ? `${theme.palette.background.paper}B3`
        : `${theme.palette.background.default}8C`
      : theme.palette.background.default,
    boxShadow: hasScrolled
      ? `0px 0px 10px ${
          theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.15)'
        }`
      : 0,
    backdropFilter: hasScrolled ? 'blur(10px)' : 0,
    zIndex: 111,
    left: 0,
    right: 0,
    top: 0,
    padding: '0.725rem 1rem',
  } as SxProps<Theme>,

  desktopHeader: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: hasScrolled
      ? theme.palette.mode === 'dark'
        ? `${theme.palette.background.paper}B3`
        : `${theme.palette.background.default}8C`
      : theme.palette.background.default,
    boxShadow: hasScrolled
      ? `0px 0px 10px ${
          theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.15)'
        }`
      : 0,
    backdropFilter: hasScrolled ? 'blur(10px)' : 0,
    display: { xs: 'none', md: 'flex' },
    alignItems: 'center',
    justifyContent: 'end',
    paddingBottom: '1rem',
    paddingTop: '1rem',
    paddingRight: 4,
    transition: 'all 0.3s ease',
    zIndex: 10,
  } as SxProps<Theme>,

  menuButton: {
    display: { xs: 'flex', md: 'none' },
    minWidth: 40,
    height: 40,
    padding: 0,
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  } as SxProps<Theme>,

  drawerContainer: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'start',
    padding: 3,
  } as SxProps<Theme>,

  drawerHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    gap: 3,
  } as SxProps<Theme>,

  logoButton: {
    all: 'unset',
    width: '120px',
    height: '31px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transform: 'rotate(90deg)',
    cursor: 'pointer',
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: 1,
    },
  } as SxProps<Theme>,

  closeButton: {
    width: '32px',
    height: '32px',
    color: theme.palette.text.primary,
    minWidth: 'unset',
    padding: 0,
  } as SxProps<Theme>,

  navButton: {
    display: 'flex',
    justifyContent: 'start',
    alignContent: 'center',
    gap: '0.875rem',
    color: theme.palette.text.primary,
    padding: '8px 12px',
    fontSize: '14px',
    height: '3rem',
    width: '100%',
    textTransform: 'none',
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  } as SxProps<Theme>,

  drawerFooter: {
    width: '100%',
    paddingTop: '1rem',
    borderTop: `1px solid ${theme.palette.border.default}`,
  } as SxProps<Theme>,

  userButton: {
    minWidth: '48px',
    height: '48px',
    padding: 0,
    borderRadius: '30px',
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
    },
  } as SxProps<Theme>,

  drawerBackdrop: {
    backgroundColor: 'rgba(234, 234, 234, 0.3)',
    backdropFilter: 'blur(5px)',
  } as SxProps<Theme>,
});

/**
 * Drawer content component
 */
const DrawerContent: React.FC<DrawerContentProps> = React.memo(
  ({ theme, user, navigate, dispatch, onClose }) => {
    const styles = useMemo(() => createStyles(theme, false), [theme]);

    const handleLogoClick = useCallback(() => {
      navigate('/');
      onClose();
    }, [navigate, onClose]);

    const handleAuthAction = useCallback(() => {
      if (user) {
        dispatch(logout());
      } else {
        navigate('/login');
      }
      onClose();
    }, [user, dispatch, navigate, onClose]);

    const navigationItems: NavigationItem[] = useMemo(
      () => [
        {
          id: 'collections',
          label: 'Collections',
          icon: <FolderOpen size={16} />,
          onClick: () => {
            navigate('/collections');
            onClose();
          },
        },
        {
          id: 'calendar',
          label: 'Calendar',
          icon: <Calendar size={16} />,
          onClick: () => {
            navigate('/calendar');
            onClose();
          },
        },
      ],
      [navigate, onClose],
    );

    return (
      <Box sx={styles.drawerContainer}>
        <Box sx={{ width: '100%' }}>
          <Box sx={styles.drawerHeader}>
            <Box
              component="button"
              type="button"
              aria-label="Go to home"
              onClick={handleLogoClick}
              sx={styles.logoButton}
            >
              <img
                src={theme.palette.mode === 'dark' ? LogoWhite : Logo}
                style={{ height: '120px' }}
                alt="Glo Assembly Logo"
              />
            </Box>
            <Button sx={styles.closeButton} onClick={onClose} aria-label="Close menu">
              <X size={16} />
            </Button>
          </Box>

          {navigationItems.map((item) => (
            <Button
              key={item.id}
              onClick={item.onClick}
              sx={styles.navButton}
              aria-label={item.label}
            >
              {item.icon}
              <Typography fontSize="14px">{item.label}</Typography>
            </Button>
          ))}
        </Box>

        <Box sx={styles.drawerFooter}>
          <ThemeToggle variant="sidebar" />
          <Button
            onClick={handleAuthAction}
            sx={styles.navButton}
            aria-label={user ? 'Logout' : 'Login or Sign Up'}
          >
            <LogOut size={16} />
            <Typography fontSize="14px">{user ? 'Logout' : 'Login / Sign Up'}</Typography>
          </Button>
        </Box>
      </Box>
    );
  },
);

DrawerContent.displayName = 'DrawerContent';

/**
 * Top Navigation Component
 *
 * Provides responsive navigation with:
 * - Mobile drawer menu
 * - Desktop fixed header
 * - User profile menu
 * - Theme toggle
 * - Scroll-aware styling
 *
 * @returns Rendered top navigation component
 *
 * @example
 * ```tsx
 * <TopNavigation />
 * ```
 */
export const TopNavigation: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();

  // Redux state
  const { user } = useSelector((state: RootState) => state.auth);

  // Component state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openUserInfo, setOpenUserInfo] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Memoized styles
  const styles = useMemo(() => createStyles(theme, hasScrolled), [theme, hasScrolled]);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [location]);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * Toggle drawer open state
   */
  const toggleDrawer = useCallback(
    (open: boolean) => () => {
      setDrawerOpen(open);
    },
    [],
  );

  /**
   * Handle user button click (login)
   */
  const handleUserButtonClick = useCallback(() => {
    navigate('/login');
  }, [navigate]);

  return (
    <>
      {/* Mobile Header */}
      <Box sx={styles.mobileHeader}>
        <Button sx={styles.menuButton} onClick={toggleDrawer(true)} aria-label="Open menu">
          <AlignJustify size={20} color="#737373" />
        </Button>
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        slotProps={{
          backdrop: {
            sx: styles.drawerBackdrop,
          },
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
        }}
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        <DrawerContent
          theme={theme}
          user={user}
          navigate={navigate}
          dispatch={dispatch}
          onClose={toggleDrawer(false)}
        />
      </Drawer>

      {/* Desktop Header */}
      <Box sx={styles.desktopHeader}>
        <ThemeToggle variant="default" />
        {user ? (
          <>
            <ProfileMenu setOpenUserInfo={setOpenUserInfo} />
            <UserInfoModal open={openUserInfo} onClose={() => setOpenUserInfo(false)} user={user} />
          </>
        ) : (
          <Button
            onClick={handleUserButtonClick}
            disableRipple
            sx={styles.userButton}
            aria-label="Login"
          >
            <User color={theme.palette.text.primary} size={20} strokeWidth={1.5} />
          </Button>
        )}
      </Box>
    </>
  );
};

// Default export for backward compatibility
export default TopNavigation;

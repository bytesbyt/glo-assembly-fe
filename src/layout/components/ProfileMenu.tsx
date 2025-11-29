/**
 * Profile Menu Component
 * Dropdown menu for user profile actions and logout
 */

import React, { useState, useCallback, useMemo, type MouseEvent } from 'react';
import {
  Box,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip,
  Divider,
  useTheme,
  type Theme,
  type SxProps,
} from '@mui/material';
import { LogOut, User } from 'lucide-react';
import { useDispatch } from 'react-redux';

import { logout } from '@/features/auth/authSlice';
import type { AppDispatch } from '@/features/store';

/**
 * Profile Menu Props
 */
interface ProfileMenuProps {
  /**
   * Callback to open user info modal
   */
  setOpenUserInfo: (open: boolean) => void;
}

/**
 * Menu item configuration
 */
interface MenuItemConfig {
  id: string;
  label: string;
  icon: React.ReactElement;
  onClick: () => void;
  dividerAfter?: boolean;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    display: 'flex',
    alignItems: 'center',
    textAlign: 'center',
  } as SxProps<Theme>,

  iconButton: {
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

  menuPaper: {
    overflow: 'visible',
    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
    mt: 1.5,
    '& .MuiAvatar-root': {
      width: 16,
      height: 16,
      ml: -0.5,
      mr: 1,
    },
    '&::before': {
      content: '""',
      display: 'block',
      position: 'absolute',
      top: 0,
      right: 10,
      width: 8,
      height: 8,
      bgcolor: 'background.paper',
      transform: 'translateY(-50%) rotate(45deg)',
      zIndex: 0,
    },
  } as SxProps<Theme>,

  menuItem: {
    minHeight: 32,
    fontSize: '0.85rem',
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
    '&:focus-visible': {
      backgroundColor: theme.palette.action.selected,
    },
  } as SxProps<Theme>,

  userIcon: {
    color: theme.palette.text.primary,
    width: 20,
    height: 20,
  } as React.CSSProperties,
});

/**
 * Profile Menu Component
 *
 * Provides user profile dropdown menu with:
 * - Profile information access
 * - Logout functionality
 * - Keyboard navigation support
 * - Accessibility features
 *
 * @param props - Component props
 * @returns Rendered profile menu component
 *
 * @example
 * ```tsx
 * <ProfileMenu setOpenUserInfo={setOpenUserInfo} />
 * ```
 */
export const ProfileMenu: React.FC<ProfileMenuProps> = ({ setOpenUserInfo }) => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();

  // Menu anchor state
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Handle menu button click
   */
  const handleClick = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  /**
   * Handle menu close
   */
  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  /**
   * Handle opening user info modal
   */
  const handleOpenUserInfo = useCallback(() => {
    setOpenUserInfo(true);
    handleClose();
  }, [setOpenUserInfo, handleClose]);

  /**
   * Handle user logout
   */
  const handleLogout = useCallback(() => {
    dispatch(logout());
    handleClose();
  }, [dispatch, handleClose]);

  /**
   * Menu items configuration
   */
  const menuItems: MenuItemConfig[] = useMemo(
    () => [
      {
        id: 'profile',
        label: 'Profile',
        icon: <User size={16} />,
        onClick: handleOpenUserInfo,
        dividerAfter: true,
      },
      {
        id: 'logout',
        label: 'Logout',
        icon: <LogOut size={16} />,
        onClick: handleLogout,
      },
    ],
    [handleOpenUserInfo, handleLogout],
  );

  /**
   * Render menu item
   */
  const renderMenuItem = useCallback(
    (item: MenuItemConfig) => (
      <React.Fragment key={item.id}>
        <MenuItem onClick={item.onClick} sx={styles.menuItem} aria-label={item.label}>
          <ListItemIcon>{item.icon}</ListItemIcon>
          {item.label}
        </MenuItem>
        {item.dividerAfter && <Divider />}
      </React.Fragment>
    ),
    [styles.menuItem],
  );

  return (
    <>
      <Box sx={styles.container}>
        <Tooltip title="Profile" placement="bottom">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={styles.iconButton}
            aria-label="Open profile menu"
            aria-controls={open ? 'profile-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
          >
            <User color={theme.palette.text.primary} size={20} strokeWidth={1.5} />
          </IconButton>
        </Tooltip>
      </Box>

      <Menu
        id="profile-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: styles.menuPaper,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        MenuListProps={{
          'aria-labelledby': 'profile-button',
        }}
      >
        {menuItems.map(renderMenuItem)}
      </Menu>
    </>
  );
};

// Default export for backward compatibility
export default ProfileMenu;

/**
 * User Info Modal Component
 * Modal dialog for displaying user information
 */

import React, { useCallback, useMemo } from 'react';
import {
  Avatar,
  Box,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  Stack,
  Typography,
  Button,
  type DialogProps,
  type Theme,
  type SxProps,
} from '@mui/material';
import { X } from 'lucide-react';

import { type User, getUserInitials } from '@/models/user.model';

/**
 * User Info Modal Props
 */
interface UserInfoModalProps {
  /**
   * Whether the modal is open
   */
  open: boolean;

  /**
   * Callback to close the modal
   */
  onClose: () => void;

  /**
   * User data to display
   */
  user: User | null;

  /**
   * Additional dialog props
   */
  dialogProps?: Partial<DialogProps>;
}

/**
 * Style configurations
 */
const createStyles = () => ({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    p: 2,
  } as SxProps<Theme>,

  closeButton: {
    color: 'text.primary',
    '&:hover': {
      backgroundColor: 'action.hover',
    },
    '&:focus-visible': {
      outline: '2px solid',
      outlineColor: 'primary.main',
      outlineOffset: 2,
    },
  } as SxProps<Theme>,

  avatar: {
    width: 48,
    height: 48,
    bgcolor: 'primary.main',
    fontSize: '1.25rem',
    fontWeight: 600,
  } as SxProps<Theme>,

  userInfo: {
    minWidth: 0,
    flex: 1,
  } as SxProps<Theme>,

  userName: {
    fontWeight: 600,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  } as SxProps<Theme>,

  userEmail: {
    color: 'text.secondary',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  } as SxProps<Theme>,

  dialogContent: {
    pt: 0,
    pb: 3,
  } as SxProps<Theme>,

  dialogActions: {
    p: 2,
  } as SxProps<Theme>,

  closeButtonAction: {
    margin: 0,
  } as SxProps<Theme>,
});

/**
 * User Info Modal Component
 *
 * Displays user information in a modal dialog with:
 * - User avatar with initials
 * - User name and email
 * - Accessible close button
 * - Responsive layout
 *
 * @param props - Component props
 * @returns Rendered user info modal component
 *
 * @example
 * ```tsx
 * <UserInfoModal
 *   open={isOpen}
 *   onClose={handleClose}
 *   user={currentUser}
 * />
 * ```
 */
export const UserInfoModal: React.FC<UserInfoModalProps> = ({
  open,
  onClose,
  user,
  dialogProps = {},
}) => {
  // Memoized styles
  const styles = useMemo(() => createStyles(), []);

  /**
   * Handle modal close
   */
  const handleClose = useCallback(
    (_event: {}, reason?: 'backdropClick' | 'escapeKeyDown') => {
      // Allow closing by backdrop click and escape key
      if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
        onClose();
      }
    },
    [onClose],
  );

  /**
   * Handle close button click
   */
  const handleCloseButtonClick = useCallback(() => {
    onClose();
  }, [onClose]);

  // Don't render if no user
  if (!user) {
    return null;
  }

  // Get user initials for avatar
  const userInitials = getUserInitials(user);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      disableEnforceFocus
      disableAutoFocus
      aria-labelledby="user-info-dialog-title"
      aria-describedby="user-info-dialog-description"
      {...dialogProps}
    >
      {/* Header */}
      <Box sx={styles.header}>
        <Typography id="user-info-dialog-title" variant="h6" component="h2">
          사용자 정보
        </Typography>
        <IconButton
          onClick={handleCloseButtonClick}
          aria-label="닫기"
          size="small"
          sx={styles.closeButton}
        >
          <X size={20} />
        </IconButton>
      </Box>

      {/* Content */}
      <DialogContent dividers sx={styles.dialogContent} id="user-info-dialog-description">
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={styles.avatar}>{userInitials}</Avatar>
          <Stack sx={styles.userInfo}>
            <Typography variant="subtitle1" sx={styles.userName} title={user.name}>
              {user.name}
            </Typography>
            <Typography variant="body2" sx={styles.userEmail} title={user.email}>
              {user.email}
            </Typography>
          </Stack>
        </Stack>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={styles.dialogActions}>
        <Button
          onClick={handleCloseButtonClick}
          variant="contained"
          size="small"
          sx={styles.closeButtonAction}
          aria-label="모달 닫기"
        >
          닫기
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Default export for backward compatibility
export default UserInfoModal;

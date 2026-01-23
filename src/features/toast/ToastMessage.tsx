/**
 * Toast Message Component
 * Displays toast notifications with customizable severity levels
 */

import { memo, useCallback } from 'react';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Slide,
  useTheme,
  type Theme,
  type SxProps,
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';

import type { RootState, AppDispatch } from '@/features/store';

import { toastRemoved } from './toastSlice';

import type { Toast, ToastSeverity } from './types';

/**
 * Color configuration for toast severity levels
 */
interface ToastColors {
  bg: string;
  text: string;
}

/**
 * Toast severity color map
 */
const TOAST_COLORS: Record<ToastSeverity, ToastColors> = {
  success: { bg: '#4CAF7D', text: '#FFFFFF' },
  error: { bg: '#EF5350', text: '#FFFFFF' },
  warning: { bg: '#FFA726', text: '#212121' },
  info: { bg: '#42A5F5', text: '#FFFFFF' },
} as const;

/**
 * Get colors for toast based on severity
 * @param severity - Toast severity level
 * @returns Colors object with background and text colors
 */
const getToastColors = (severity: ToastSeverity): ToastColors => {
  return TOAST_COLORS[severity] || TOAST_COLORS.info;
};

/**
 * Toast item component props
 */
interface ToastItemProps {
  toast: Toast;
  onClose: (id: string) => void;
  colors: ToastColors;
}

/**
 * Individual toast item component
 */
const ToastItem = memo<ToastItemProps>(({ toast, onClose, colors }) => {
  const handleClose = useCallback(() => {
    onClose(toast.id);
  }, [toast.id, onClose]);

  const paperStyles: SxProps<Theme> = {
    minWidth: 240,
    maxWidth: 360,
    px: 2,
    py: 1,
    borderRadius: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    bgcolor: colors.bg,
    color: colors.text,
  };

  const textStyles: SxProps<Theme> = {
    fontSize: '0.85rem',
    fontWeight: 500,
    mr: 1,
    wordBreak: 'break-word',
  };

  const buttonStyles: SxProps<Theme> = {
    ml: 1,
    color: colors.text,
    flexShrink: 0,
    '&:hover': {
      bgcolor: 'rgba(255, 255, 255, 0.1)',
    },
  };

  return (
    <Slide
      key={toast.id}
      in
      direction="left"
      mountOnEnter
      unmountOnExit
      timeout={{
        enter: 225,
        exit: 195,
      }}
    >
      <Paper
        elevation={6}
        sx={paperStyles}
        role="alert"
        aria-live={toast.severity === 'error' ? 'assertive' : 'polite'}
        aria-atomic="true"
      >
        <Typography variant="body2" sx={textStyles}>
          {toast.message}
        </Typography>
        <IconButton
          size="small"
          onClick={handleClose}
          sx={buttonStyles}
          aria-label="Close notification"
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Paper>
    </Slide>
  );
});

ToastItem.displayName = 'ToastItem';

/**
 * Toast container component props
 */
interface ToastContainerProps {
  /**
   * Maximum number of toasts to display simultaneously
   * @default 5
   */
  maxToasts?: number;
  /**
   * Position of the toast container
   * @default 'top-right'
   */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

/**
 * Get position styles based on position prop
 */
const getPositionStyles = (
  position: ToastContainerProps['position'] = 'top-right',
): SxProps<Theme> => {
  const baseStyles: SxProps<Theme> = {
    position: 'fixed',
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    pointerEvents: 'none',
    '& > *': {
      pointerEvents: 'auto',
    },
  };

  switch (position) {
    case 'top-left':
      return { ...baseStyles, top: 16, left: 16 };
    case 'bottom-right':
      return { ...baseStyles, bottom: 16, right: 16 };
    case 'bottom-left':
      return { ...baseStyles, bottom: 16, left: 16 };
    case 'top-right':
    default:
      return { ...baseStyles, top: 16, right: 16 };
  }
};

/**
 * ToastMessage Component
 *
 * Displays toast notifications with customizable severity levels
 * and automatic dismissal functionality.
 *
 * Features:
 * - Multiple severity levels (success, error, warning, info)
 * - Slide animation
 * - Manual dismiss capability
 * - Customizable position
 * - Maximum toast limit
 * - Accessibility support
 *
 * @example
 * ```tsx
 * // Basic usage
 * <ToastMessage />
 *
 * // With custom props
 * <ToastMessage maxToasts={3} position="bottom-right" />
 * ```
 */
export const ToastMessage: React.FC<ToastContainerProps> = memo(
  ({ maxToasts = 5, position = 'top-right' }) => {
    const theme = useTheme();
    const dispatch = useDispatch<AppDispatch>();

    // Select toasts from Redux store
    const toasts = useSelector((state: RootState) => state.toast.items);

    // Limit the number of visible toasts
    const visibleToasts = toasts.slice(0, maxToasts);

    /**
     * Handle toast close action
     */
    const handleToastClose = useCallback(
      (id: string) => {
        dispatch(toastRemoved(id));
      },
      [dispatch],
    );

    // Don't render if no toasts
    if (visibleToasts.length === 0) {
      return null;
    }

    const containerStyles: SxProps<Theme> = {
      ...getPositionStyles(position),
      zIndex: theme.zIndex.snackbar,
    };

    return (
      <Box sx={containerStyles}>
        {visibleToasts.map((toast) => {
          const colors = getToastColors(toast.severity);
          return (
            <ToastItem key={toast.id} toast={toast} colors={colors} onClose={handleToastClose} />
          );
        })}
      </Box>
    );
  },
);

ToastMessage.displayName = 'ToastMessage';

// Default export for backward compatibility
export default ToastMessage;

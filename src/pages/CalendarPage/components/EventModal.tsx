/**
 * Event Modal Component
 * Modal dialog for displaying and managing calendar event details
 */

import React, { useCallback, useMemo, type MouseEvent } from 'react';
import {
  Box,
  Chip,
  Divider,
  IconButton,
  Modal,
  Switch,
  Typography,
  useTheme,
  type Theme,
  type SxProps,
  type SwitchProps,
} from '@mui/material';
import { X } from 'lucide-react';

import type { CalendarEvent, NoteCategory } from '@/models';

/**
 * Extended properties for calendar events
 * These are custom properties added to FullCalendar events
 */
interface EventExtendedProps {
  content?: string;
  done: boolean;
  categoryName: string;
  categoryColor: string;
  categoryType: NoteCategory;
}

/**
 * Calendar event with extended properties
 * Extends the base CalendarEvent with FullCalendar-specific fields
 */
interface ExtendedCalendarEvent extends Omit<CalendarEvent, 'category'> {
  extendedProps: EventExtendedProps;
}

/**
 * Event Modal Component Props
 * Using a custom interface since the actual implementation
 * differs from the one defined in types.ts
 */
interface EventModalComponentProps {
  /**
   * Whether the modal is open
   */
  open: boolean;

  /**
   * Callback to close the modal
   */
  onClose: () => void;

  /**
   * Event data to display
   */
  event: ExtendedCalendarEvent | null;

  /**
   * Callback when event status changes
   */
  onStatusChange: (eventId: string, isCompleted: boolean) => void;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  modal: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: '90%', sm: 450 },
    maxWidth: '90vw',
    bgcolor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
    borderRadius: 2,
    boxShadow: 24,
    p: 4,
    outline: 'none',
  } as SxProps<Theme>,

  closeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    color: theme.palette.text.secondary,
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
    },
  } as SxProps<Theme>,

  title: {
    fontWeight: 600,
    color: theme.palette.text.primary,
    pr: 2,
  } as SxProps<Theme>,

  categoryChip: (categoryColor: string) =>
    ({
      backgroundColor: categoryColor,
      color: theme.palette.background.paper,
      fontWeight: 500,
      fontSize: '0.75rem',
      height: 24,
    }) as SxProps<Theme>,

  sectionTitle: {
    color: theme.palette.text.secondary,
    mb: 1,
    fontSize: '0.875rem',
    fontWeight: 500,
  } as SxProps<Theme>,

  sectionContent: {
    color: theme.palette.text.primary,
    fontSize: '0.95rem',
  } as SxProps<Theme>,

  description: {
    color: theme.palette.text.primary,
    fontSize: '0.95rem',
    lineHeight: 1.6,
  } as SxProps<Theme>,

  statusContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as SxProps<Theme>,

  statusBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
  } as SxProps<Theme>,

  statusText: (isDone: boolean) =>
    ({
      color: isDone
        ? theme.palette.success?.main || theme.palette.text.primary
        : theme.palette.text.primary,
      fontWeight: isDone ? 500 : 400,
      fontSize: '0.875rem',
    }) as SxProps<Theme>,

  statusLabel: {
    color: theme.palette.text.secondary,
    fontSize: '0.875rem',
  } as SxProps<Theme>,

  statusSwitch: {
    '& .MuiSwitch-switchBase.Mui-checked': {
      color: theme.palette.success?.main || theme.palette.primary.main,
    },
    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
      backgroundColor: theme.palette.success?.main || theme.palette.primary.main,
    },
  } as SxProps<Theme>,
});

/**
 * Format date for display
 */
const formatDate = (dateString: Date | string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Event Modal Component
 *
 * Displays detailed information about a calendar event with:
 * - Event title and category
 * - Due date
 * - Description (if available)
 * - Status with toggle to mark complete/incomplete
 * - Responsive layout
 * - Accessibility features
 *
 * @param props - Component props
 * @returns Rendered event modal component
 *
 * @example
 * ```tsx
 * <EventModal
 *   open={isModalOpen}
 *   event={selectedEvent}
 *   onClose={() => setIsModalOpen(false)}
 *   onStatusChange={(id, completed) => updateEventStatus(id, completed)}
 * />
 * ```
 */
export const EventModal: React.FC<EventModalComponentProps> = ({
  open,
  onClose,
  event,
  onStatusChange,
}) => {
  const theme = useTheme();

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Handle status change toggle
   */
  const handleStatusChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      e.stopPropagation();
      if (event) {
        onStatusChange(event.id, !event.extendedProps.done);
      }
    },
    [event, onStatusChange],
  );

  /**
   * Handle modal close
   */
  const handleClose = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onClose();
    },
    [onClose],
  );

  // Don't render if no event
  if (!event) return null;

  const { extendedProps } = event;
  const formattedDate = formatDate(event.start);

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="event-modal-title"
      aria-describedby="event-modal-description"
    >
      <Box sx={styles.modal}>
        {/* Close Button */}
        <IconButton onClick={handleClose} sx={styles.closeButton} aria-label="Close modal">
          <X size={20} />
        </IconButton>

        {/* Event Title */}
        <Box sx={{ mb: 2 }}>
          <Typography id="event-modal-title" variant="h5" sx={styles.title}>
            {event.title}
          </Typography>
        </Box>

        {/* Category Chip */}
        <Box sx={{ mb: 2 }}>
          <Chip
            label={extendedProps.categoryName}
            size="small"
            sx={styles.categoryChip(extendedProps.categoryColor)}
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Due Date */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={styles.sectionTitle}>
            Due Date
          </Typography>
          <Typography variant="body1" sx={styles.sectionContent}>
            {formattedDate}
          </Typography>
        </Box>

        {/* Description */}
        {extendedProps.content && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={styles.sectionTitle}>
              Description
            </Typography>
            <Typography id="event-modal-description" variant="body1" sx={styles.description}>
              {extendedProps.content}
            </Typography>
          </Box>
        )}

        <Divider sx={{ mb: 3 }} />

        {/* Status Section */}
        <Box sx={styles.statusContainer}>
          <Box sx={styles.statusBox}>
            <Typography variant="subtitle2" sx={styles.sectionTitle}>
              Status:
            </Typography>
            <Typography variant="body2" sx={styles.statusText(extendedProps.done)}>
              {extendedProps.done ? 'Completed' : 'Pending'}
            </Typography>
          </Box>

          <Box sx={styles.statusBox}>
            <Typography variant="body2" sx={styles.statusLabel}>
              {extendedProps.done ? 'Mark as incomplete' : 'Mark as complete'}
            </Typography>
            <Switch
              checked={extendedProps.done}
              onChange={handleStatusChange}
              size="small"
              sx={styles.statusSwitch}
              inputProps={{
                'aria-label': extendedProps.done ? 'Mark as incomplete' : 'Mark as complete',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

// Default export for backward compatibility
export default EventModal;

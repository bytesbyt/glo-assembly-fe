/**
 * Main Calendar Component
 * Full-featured calendar display with task and reminder management
 */

import React, { useMemo, useState, useCallback } from 'react';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import {
  alpha,
  Box,
  Paper,
  useTheme,
  useMediaQuery,
  type Theme,
  type SxProps,
} from '@mui/material';
import { useDispatch } from 'react-redux';

import { updateNote, getStatics } from '@/features/notes/noteSlice';
import type { CalendarStatistics } from '@/models/calendar.model';
import type { Note, NoteCategory } from '@/models/note.model';
import type { AppDispatch } from '@/store';

import EventModal from './EventModal';

import type {
  DatesSetArg,
  EventClickArg,
  EventContentArg,
  EventSourceInput,
} from '@fullcalendar/core';

/**
 * Props for MainCalendar component
 */
interface MainCalendarProps {
  /**
   * Calendar statistics data
   */
  statics: CalendarStatistics;

  /**
   * Current date for calendar display
   */
  currentDate: Date;

  /**
   * Callback when date changes
   */
  onDateChange?: (date: Date) => void;
}

/**
 * FullCalendar event structure
 */
interface CalendarEventData {
  id: string;
  title: string;
  start: Date | string;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  displayOrder: number;
  extendedProps: {
    content: string;
    done: boolean;
    categoryName: string;
    categoryColor: string;
    categoryType?: NoteCategory;
  };
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme, isMobile: boolean) => ({
  calendarWrapper: {
    flex: 1,
    mt: 1,
    '& .fc': {
      fontFamily: theme.typography.fontFamily,
    },
    '& .fc-toolbar': {
      marginBottom: '1.5rem',
    },
    '& .fc-toolbar-title': {
      fontSize: '1.5rem',
      fontWeight: '400',
      textTransform: 'capitalize',
      fontFamily: '"playfair-display", serif',
    },
    '& .fc-button': {
      backgroundColor: theme.palette.background.paper,
      border: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
      color: theme.palette.text.primary,
      fontSize: '0.9rem',
      fontWeight: '400',
      textTransform: 'none',
      borderRadius: '0.25rem',
      transition: 'all 0.2s',
      '&:hover': {
        backgroundColor: '#f5f5f5',
        borderColor: theme.palette.border?.strong || theme.palette.divider,
      },
      '&:focus': {
        boxShadow: 'none',
      },
    },
    '& .fc-button-primary:not(:disabled).fc-button-active': {
      backgroundColor: '#f0f0f0',
      color: theme.palette.text.primary,
      borderColor: theme.palette.border?.strong || theme.palette.divider,
    },
    '& .fc-button-group': {
      '& .fc-button': {
        marginLeft: '0',
        borderRadius: '0',
      },
      '& .fc-button:first-of-type': {
        borderRadius: '0.25rem 0 0 0.25rem',
      },
      '& .fc-button:last-of-type': {
        borderRadius: '0 0.25rem 0.25rem 0',
      },
    },
    '& .fc-today-button': {
      marginLeft: '0.5rem',
      borderRadius: '0.25rem',
      backgroundColor: `${theme.palette.background.paper} !important`,
      border: `1px solid ${theme.palette.border?.default || theme.palette.divider} !important`,
      color: `${theme.palette.text.primary} !important`,
      '&:hover': {
        backgroundColor: '#f5f5f5',
        borderColor: `${theme.palette.border?.strong || theme.palette.divider} !important`,
      },
      '&:disabled': {
        backgroundColor: `${theme.palette.background.paper} !important`,
        opacity: '0.65',
      },
    },
    '& .fc-theme-standard td, & .fc-theme-standard th': {
      border: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
    },
    '& .fc-theme-standard .fc-scrollgrid': {
      border: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
      overflow: 'hidden',
    },
    '& .fc-popover-header ': {
      background: theme.palette.background.paper,
      fontSize: '0.825rem',
    },
    '& .fc-popover-body ': {
      borderTop: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
      background: alpha(theme.palette.background.paper, 0.9),
    },
    '& .fc-col-header': {
      backgroundColor: theme.palette.background.paper,
    },
    '& .fc-col-header-cell': {
      padding: '0.2rem 0',
      fontWeight: '700',
      fontSize: '0.825rem',
      color: theme.palette.text.secondary,
      textAlign: 'center',
    },
    '& .fc-daygrid-day': {
      backgroundColor: theme.palette.background.paper,
      height: isMobile ? '5.625rem' : '6.9375rem',
      minHeight: isMobile ? '5.625rem' : '6.9375rem',
    },
    '& .fc-daygrid-day-frame': {
      padding: '0.25rem',
      height: isMobile ? '5rem' : 'calc(6.9375rem - 0.5rem)',
      minHeight: isMobile ? '5rem' : 'calc(6.9375rem - 0.5rem)',
    },
    '& .fc-daygrid-day-number': {
      fontSize: '0.825rem',
      color: theme.palette.text.primary,
      float: 'left',
    },
    '& .fc-daygrid-more-link': {
      fontSize: '0.8rem',
      marginTop: '0.25rem',
    },
    '& .fc-day-today': {
      backgroundColor: 'transparent !important',
    },
    '& .fc-day-today .fc-daygrid-day-number': {
      backgroundColor: theme.palette.text?.accent || theme.palette.primary.main,
      color: theme.palette.background.paper,
      borderRadius: '50%',
      width: '1.5rem',
      height: '1.5rem',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '600',
      float: 'none',
      marginBottom: '0.125rem',
    },
    '& .fc-event': {
      padding: '0 0.25rem',
      fontSize: '0.7rem',
      cursor: 'pointer',
      transition: 'opacity 0.2s',
      borderRadius: '1rem',
      marginBottom: '0.125rem',
      '&:hover': {
        opacity: '0.9',
      },
    },
    '& .fc-event-title': {
      fontWeight: '500',
    },
    '& .fc-daygrid-event-dot': {
      display: 'none',
    },
    '& .fc-daygrid-day-events': {
      marginTop: '0.125rem',
    },
    '& .fc .fc-daygrid-body-natural .fc-daygrid-day-events': {
      marginBottom: '0.25rem',
    },
  } as SxProps<Theme>,

  container: {
    p: 3,
    borderRadius: 2,
    height: '100%',
    maxHeight: '51.412rem',
    display: 'flex',
    flexDirection: 'column',
  } as SxProps<Theme>,
});

/**
 * Main Calendar Component
 *
 * Displays a full-featured calendar with:
 * - Monthly view of tasks and reminders
 * - Click events to view details
 * - Task completion status management
 * - Responsive design
 * - Color-coded categories
 * - Today highlighting
 *
 * @param props - Component props
 * @returns Rendered calendar component
 *
 * @example
 * ```tsx
 * <MainCalendar
 *   statics={calendarStatistics}
 *   currentDate={new Date()}
 *   onDateChange={(date) => setCurrentDate(date)}
 * />
 * ```
 */
export const MainCalendar: React.FC<MainCalendarProps> = ({
  statics,
  currentDate,
  onDateChange,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Local state
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Memoized styles
  const styles = useMemo(() => createStyles(theme, isMobile), [theme, isMobile]);

  /**
   * Handle calendar date changes
   */
  const handleDatesSet = useCallback(
    (dateInfo: DatesSetArg) => {
      const newDate = dateInfo.view.currentStart;
      if (onDateChange) {
        onDateChange(newDate);
      }
    },
    [onDateChange],
  );

  /**
   * Handle event click
   */
  const handleEventClick = useCallback((info: EventClickArg) => {
    setSelectedEventId(info.event.id);
    setModalOpen(true);
  }, []);

  /**
   * Handle modal close
   */
  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setSelectedEventId(null);
  }, []);

  /**
   * Handle task status change
   */
  const handleStatusChange = useCallback(
    (eventId: string, newStatus: boolean) => {
      const updatedNote = {
        completion: {
          isCompleted: newStatus,
        },
      };

      dispatch(
        updateNote({
          noteId: eventId,
          noteData: updatedNote,
        }),
      ).then(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        dispatch(getStatics({ year, month }));
      });
    },
    [dispatch, currentDate],
  );

  /**
   * Transform notes to calendar events
   */
  const calendarEvents = useMemo((): CalendarEventData[] => {
    if (statics?.monthlyNotes && Array.isArray(statics.monthlyNotes)) {
      return statics.monthlyNotes
        .filter(
          (event: Note) =>
            ['Task', 'Reminder'].includes(event.category?.name) &&
            Boolean(event.completion?.dueDate),
        )
        .sort((a: Note, b: Note) => {
          // Sort completed items to the bottom
          if (a.completion?.isCompleted !== b.completion?.isCompleted) {
            return a.completion?.isCompleted ? 1 : -1;
          }
          return 0;
        })
        .map((event: Note) => ({
          id: event._id,
          title: event.title,
          start: event.completion?.dueDate || '',
          backgroundColor: event.completion?.isCompleted
            ? theme.palette.border?.default || theme.palette.divider
            : event.category?.color || theme.palette.primary.main,
          borderColor: event.completion?.isCompleted
            ? theme.palette.border?.default || theme.palette.divider
            : event.category?.color || theme.palette.primary.main,
          textColor: theme.palette.text.primary,
          displayOrder: event.completion?.isCompleted ? 2 : 1,
          extendedProps: {
            content: event.content,
            done: event.completion?.isCompleted || false,
            categoryName: event.category.name,
            categoryColor: event.category.color,
            categoryType: event.category.name,
          },
        }));
    }
    return [];
  }, [statics, theme]);

  /**
   * Get current selected event
   */
  const currentEvent = useMemo(() => {
    if (!selectedEventId || !statics?.monthlyNotes) return null;
    return statics.monthlyNotes.find((event: Note) => event._id === selectedEventId);
  }, [selectedEventId, statics?.monthlyNotes]);

  /**
   * Format event for modal
   */
  const formattedEvent = useMemo(() => {
    if (!currentEvent) return null;

    return {
      id: currentEvent._id,
      title: currentEvent.title,
      start: currentEvent.completion?.dueDate || '',
      extendedProps: {
        content: currentEvent.content,
        done: currentEvent.completion?.isCompleted || false,
        categoryName: currentEvent.category.name,
        categoryColor: currentEvent.category.color,
        categoryType: currentEvent.category.name,
      },
    };
  }, [currentEvent]);

  return (
    <Paper sx={styles.container}>
      <Box sx={styles.calendarWrapper}>
        <FullCalendar
          plugins={[dayGridPlugin]}
          initialDate={currentDate}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'today',
            center: 'title',
            right: 'prev,next',
          }}
          events={calendarEvents as EventSourceInput}
          height="100%"
          contentHeight="auto"
          aspectRatio={1.8}
          weekends
          dayHeaderFormat={{ weekday: 'short' }}
          eventDisplay="block"
          dayMaxEvents={isMobile ? 1 : 2}
          moreLinkClick="popover"
          eventClick={handleEventClick}
          displayEventTime={false}
          datesSet={handleDatesSet}
          eventOrder="displayOrder,title"
        />
      </Box>

      <EventModal
        open={modalOpen}
        onClose={handleCloseModal}
        event={formattedEvent}
        onStatusChange={handleStatusChange}
      />
    </Paper>
  );
};

// Default export for backward compatibility
export default MainCalendar;

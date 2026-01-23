/**
 * Mini Calendar Component
 * Compact calendar for date navigation and selection
 */

import React, { useMemo, useRef, useState, useCallback } from 'react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
  Box,
  IconButton,
  Paper,
  Typography,
  useTheme,
  type Theme,
  type SxProps,
} from '@mui/material';

import type { DatesSetArg, CalendarApi } from '@fullcalendar/core';

/**
 * Month labels for display
 */
const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    p: 3,
    borderRadius: 2,
    width: '100%',
    minHeight: { md: '480px' },
  } as SxProps<Theme>,

  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    mb: 2,
    gap: 1,
  } as SxProps<Theme>,

  monthLabel: {
    minWidth: 120,
    textAlign: 'center',
    fontSize: '0.8rem',
  } as SxProps<Theme>,

  calendarWrapper: {
    '& .fc': {
      fontFamily: theme.typography.fontFamily,
    },
    '& .fc-theme-standard td, .fc-theme-standard th, .fc-scrollgrid': {
      border: 'none',
    },
    '& .fc-toolbar': {
      display: 'none',
    },
    '& .fc-col-header-cell': {
      padding: { xs: '0.5rem 0', lg: '0.25rem 0' },
      fontSize: { xs: '0.75rem', lg: '0.625rem' },
      color: theme.palette.text.secondary,
      textTransform: 'uppercase',
    },
    '& .fc-daygrid-day': {
      padding: { xs: '0.125rem', lg: '0.0625rem' },
      '&:hover': {
        backgroundColor: '#f5f5f5',
      },
      '& .fc-daygrid-day-frame': {
        minHeight: { xs: '1.5rem', md: '1.5rem', lg: '1rem' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      },
      '& .fc-daygrid-day-number': {
        fontSize: { xs: '0.75rem', lg: '0.625rem' },
        width: { xs: '1.5rem', lg: '1.25rem' },
        height: { xs: '1.5rem', lg: '1.25rem' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        transition: 'all 0.2s',
      },
    },
    '& .fc-day-today': {
      backgroundColor: 'transparent !important',
      '& .fc-daygrid-day-number': {
        backgroundColor: theme.palette.text?.accent || theme.palette.primary.main,
        color: theme.palette.background.paper,
        fontWeight: 500,
      },
    },
    '& .fc-day-selected .fc-daygrid-day-number': {
      backgroundColor: theme.palette.text?.accent || theme.palette.primary.main,
      color: theme.palette.background.paper,
    },
  } as SxProps<Theme>,
});

/**
 * Mini Calendar Component
 *
 * A compact calendar widget that provides:
 * - Month navigation with previous/next buttons
 * - Today highlighting
 * - Date selection capability
 * - Responsive design
 * - Clean, minimal interface
 *
 * Features:
 * - No event display (date navigation only)
 * - Variable week count
 * - Narrow weekday headers
 * - Hover effects on dates
 *
 * @returns Rendered mini calendar component
 *
 * @example
 * ```tsx
 * <MiniCalendar />
 * ```
 */
export const MiniCalendar: React.FC = () => {
  const theme = useTheme();
  const calendarRef = useRef<FullCalendar | null>(null);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Navigate to previous month
   */
  const handlePrevMonth = useCallback(() => {
    const calendarApi: CalendarApi | undefined = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.prev();
      setCurrentDate(calendarApi.getDate());
    }
  }, []);

  /**
   * Navigate to next month
   */
  const handleNextMonth = useCallback(() => {
    const calendarApi: CalendarApi | undefined = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.next();
      setCurrentDate(calendarApi.getDate());
    }
  }, []);

  /**
   * Handle calendar date changes
   */
  const handleDatesSet = useCallback((arg: DatesSetArg) => {
    setCurrentDate(arg.view.calendar.getDate());
  }, []);

  /**
   * Format current month and year display
   */
  const monthYearDisplay = useMemo(() => {
    const monthIndex = currentDate.getMonth();
    const year = currentDate.getFullYear();
    return `${MONTH_LABELS[monthIndex]} ${year}`;
  }, [currentDate]);

  return (
    <Paper sx={styles.container}>
      {/* Month Navigation Header */}
      <Box sx={styles.header}>
        <IconButton size="small" onClick={handlePrevMonth} aria-label="Previous month">
          <ChevronLeftIcon fontSize="small" />
        </IconButton>

        <Typography sx={styles.monthLabel}>{monthYearDisplay}</Typography>

        <IconButton size="small" onClick={handleNextMonth} aria-label="Next month">
          <ChevronRightIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Calendar Display */}
      <Box sx={styles.calendarWrapper}>
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={false}
          height="auto"
          dayHeaderFormat={{ weekday: 'narrow' }}
          fixedWeekCount={false}
          selectable
          eventDisplay="none"
          datesSet={handleDatesSet}
        />
      </Box>
    </Paper>
  );
};

// Default export for backward compatibility
export default MiniCalendar;

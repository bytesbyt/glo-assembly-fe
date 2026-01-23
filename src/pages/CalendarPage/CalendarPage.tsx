/**
 * Calendar Page Component
 * Main page for calendar view with sidebar
 */

import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Box, CircularProgress, Container, type Theme, type SxProps } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';

import { getStatics } from '@/features/notes/noteSlice';
import type { RootState, AppDispatch } from '@/store';

import CalendarSidebar from './components/CalendarSidebar';
import MainCalendar from './components/MainCalendar';

/**
 * Style configurations
 */
const createStyles = () => ({
  loadingContainer: {
    my: 10,
    display: 'flex',
    justifyContent: 'center',
  } as SxProps<Theme>,

  pageContainer: {
    my: 10,
  } as SxProps<Theme>,

  mainLayout: {
    display: 'flex',
    gap: 2,
    flexDirection: { xs: 'column', md: 'row' },
    alignItems: 'stretch',
  } as SxProps<Theme>,

  calendarSection: {
    flex: 1,
    minWidth: 0,
    order: { xs: 1, md: 1 },
    display: 'flex',
    flexDirection: 'column',
  } as SxProps<Theme>,

  sidebarSection: {
    width: { xs: '100%', md: '280px' },
    flexShrink: 0,
    order: { xs: 2, md: 2 },
    display: 'flex',
    flexDirection: 'column',
  } as SxProps<Theme>,
});

/**
 * Calendar Page Component
 *
 * Main calendar page that displays:
 * - Full-sized calendar with events
 * - Sidebar with task board and heatmap
 * - Loading state while fetching data
 * - Responsive layout for mobile/desktop
 *
 * Features:
 * - Monthly view of tasks and reminders
 * - Dynamic date navigation
 * - Real-time statistics updates
 * - Task completion tracking
 *
 * @returns Rendered calendar page component
 *
 * @example
 * ```tsx
 * <CalendarPage />
 * ```
 */
export const CalendarPage: React.FC = () => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const dispatch = useDispatch<AppDispatch>();

  // Redux state
  const { statics, loading } = useSelector((state: RootState) => state.notes);

  // Memoized styles
  const styles = useMemo(() => createStyles(), []);

  // Extract year and month from current date
  const { year, month } = useMemo(
    () => ({
      year: currentDate.getFullYear(),
      month: currentDate.getMonth() + 1,
    }),
    [currentDate],
  );

  /**
   * Fetch statistics when date changes
   */
  useEffect(() => {
    dispatch(getStatics({ year, month }));
  }, [dispatch, year, month]);

  /**
   * Handle calendar date change
   */
  const handleDateChange = useCallback((newDate: Date) => {
    setCurrentDate(newDate);
  }, []);

  // Loading state
  if (loading) {
    return (
      <Container sx={styles.loadingContainer}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={styles.pageContainer}>
      <Box sx={styles.mainLayout}>
        {/* Main Calendar Section */}
        <Box sx={styles.calendarSection}>
          <MainCalendar
            statics={statics}
            currentDate={currentDate}
            onDateChange={handleDateChange}
          />
        </Box>

        {/* Sidebar Section */}
        <Box sx={styles.sidebarSection}>
          <CalendarSidebar statics={statics} currentDate={currentDate} />
        </Box>
      </Box>
    </Container>
  );
};

// Default export for backward compatibility
export default CalendarPage;

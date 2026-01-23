/**
 * Calendar Sidebar Component
 * Sidebar containing task heatmap and task board for the calendar page
 */

import React, { useMemo } from 'react';
import { Box, type Theme, type SxProps } from '@mui/material';

// import MiniCalendar from './MiniCalendar';
import TaskBoard from './TaskBoard';
import TaskCountHeatmap from './TaskCountHeatmap';

import type { CalendarSidebarProps } from '../types';

/**
 * Style configurations
 */
const createStyles = () => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    height: '100%',
  } as SxProps<Theme>,
});

/**
 * Calendar Sidebar Component
 *
 * Provides a sidebar for the calendar page containing:
 * - Task count heatmap visualization
 * - Task board for managing tasks
 * - Mini calendar navigation (commented out)
 *
 * @param props - Component props
 * @returns Rendered calendar sidebar component
 *
 * @example
 * ```tsx
 * <CalendarSidebar
 *   statics={calendarStatistics}
 *   currentDate={new Date()}
 * />
 * ```
 */
export const CalendarSidebar: React.FC<CalendarSidebarProps> = ({ statics, currentDate }) => {
  // Memoized styles
  const styles = useMemo(() => createStyles(), []);

  return (
    <Box sx={styles.container}>
      {/* Mini Calendar - Currently disabled */}
      {/* <MiniCalendar currentDate={currentDate} /> */}

      {/* Task Count Heatmap */}
      <TaskCountHeatmap statics={statics} currentDate={currentDate} />

      {/* Task Board */}
      <TaskBoard statics={statics} currentDate={currentDate} />
    </Box>
  );
};

// Default export for backward compatibility
export default CalendarSidebar;

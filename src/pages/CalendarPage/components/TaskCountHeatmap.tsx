/**
 * Task Count Heatmap Component
 * Visual heatmap display of task completion counts by day
 */

import React, { useMemo } from 'react';
import { Box, Paper, Typography, useTheme, type Theme, type SxProps } from '@mui/material';

import { MONTH_LABELS } from '@/constants/calendar.constants';
import type { CalendarStatistics, DailyCount } from '@/models/calendar.model';
import { getColors } from '@/theme/theme';

/**
 * Props for TaskCountHeatmap component
 */
interface TaskCountHeatmapProps {
  /**
   * Calendar statistics data
   */
  statics: CalendarStatistics;

  /**
   * Current date for month/year display
   */
  currentDate: Date;
}

/**
 * Calendar structure for rendering
 */
interface CalendarStructure {
  dayNumbers: number[][];
  firstDay: number;
  daysInMonth: number;
}

/**
 * Transform task data to a 6x7 grid for calendar display
 */
const transformDataToGrid = (
  taskData: DailyCount | undefined,
  year: number,
  month: number,
): number[][] => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const grid: number[][] = [];

  const safeTaskData = taskData || {};

  for (let week = 0; week < 6; week++) {
    const weekData: number[] = [];

    for (let day = 0; day < 7; day++) {
      const cellIndex = week * 7 + day;
      const dayNumber = cellIndex - firstDay + 1;

      if (cellIndex < firstDay || dayNumber > daysInMonth) {
        weekData.push(0);
      } else {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`;
        weekData.push(safeTaskData[dateStr] || 0);
      }
    }
    grid.push(weekData);
  }

  return grid;
};

/**
 * Generate calendar structure with day numbers
 */
const generateCalendarStructure = (year: number, month: number): CalendarStructure => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const dayNumbers: number[][] = [];
  let dayCounter = 1;
  let nextMonthCounter = 1;

  for (let week = 0; week < 6; week++) {
    const weekDays: number[] = [];

    for (let day = 0; day < 7; day++) {
      const cellIndex = week * 7 + day;

      if (cellIndex < firstDay) {
        weekDays.push(daysInPrevMonth - firstDay + day + 1);
      } else if (dayCounter <= daysInMonth) {
        weekDays.push(dayCounter);
        dayCounter++;
      } else {
        weekDays.push(nextMonthCounter);
        nextMonthCounter++;
      }
    }
    dayNumbers.push(weekDays);
  }

  return { dayNumbers, firstDay, daysInMonth };
};

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    p: 3,
    borderRadius: 2,
    width: '100%',
  } as SxProps<Theme>,

  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    mb: 1,
  } as SxProps<Theme>,

  monthTitle: {
    minWidth: 120,
    textAlign: 'center',
    fontSize: '0.8rem',
  } as SxProps<Theme>,

  calendarContainer: {
    display: 'flex',
    justifyContent: 'center',
  } as SxProps<Theme>,

  calendarGrid: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: '0.1875rem',
  } as SxProps<Theme>,

  weekRow: {
    display: 'flex',
    gap: '0.1875rem',
  } as SxProps<Theme>,

  dayCell: (isCurrentMonth: boolean, taskCount: number, color: string) =>
    ({
      width: '1.25rem',
      height: '1.25rem',
      backgroundColor: isCurrentMonth ? color : 'transparent',
      borderRadius: '0.1875rem',
      cursor: 'pointer',
      border: `0.5px solid ${theme.palette.border?.strong || theme.palette.divider}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.625rem',
      color: isCurrentMonth ? theme.palette.text.primary : theme.palette.text.secondary,
      '&:hover': {
        border: `0.5px solid ${theme.palette.border?.default || theme.palette.divider}`,
      },
    }) as SxProps<Theme>,

  legend: {
    mt: 2,
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    justifyContent: 'center',
  } as SxProps<Theme>,

  legendText: {
    fontSize: '0.6875rem',
    color: theme.palette.text.secondary,
  } as SxProps<Theme>,

  legendBox: (color: string) =>
    ({
      width: '0.625rem',
      height: '0.625rem',
      backgroundColor: color,
      borderRadius: '0.125rem',
      border: `0.5px solid ${theme.palette.border?.strong || theme.palette.divider}`,
    }) as SxProps<Theme>,

  footer: {
    mt: 1,
    textAlign: 'center',
  } as SxProps<Theme>,

  totalText: {
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  } as SxProps<Theme>,
});

/**
 * Task Count Heatmap Component
 *
 * Displays a calendar heatmap showing the number of tasks completed each day.
 * Uses color intensity to represent task count levels:
 * - Empty: 0 tasks
 * - Low: 1-2 tasks
 * - Medium: 3-4 tasks
 * - High: 5-6 tasks
 * - Very High: 7+ tasks
 *
 * @param props - Component props
 * @returns Rendered heatmap component
 *
 * @example
 * ```tsx
 * <TaskCountHeatmap
 *   statics={calendarStatistics}
 *   currentDate={new Date()}
 * />
 * ```
 */
export const TaskCountHeatmap: React.FC<TaskCountHeatmapProps> = ({ statics, currentDate }) => {
  const theme = useTheme();

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Get theme-aware colors
  const COLORS = useMemo(() => getColors(theme.palette.mode), [theme.palette.mode]);

  /**
   * Get color intensity based on task count
   */
  const getColorIntensity = useMemo(
    () =>
      (count: number): string => {
        if (count === 0) return COLORS.empty;
        if (count <= 2) return COLORS.low;
        if (count <= 4) return COLORS.medium;
        if (count <= 6) return COLORS.high;
        return COLORS.veryHigh;
      },
    [COLORS],
  );

  // Generate calendar structure
  const { dayNumbers, firstDay, daysInMonth } = useMemo(
    () => generateCalendarStructure(currentDate.getFullYear(), currentDate.getMonth()),
    [currentDate],
  );

  // Transform task data to grid
  const calendarData = useMemo(
    () =>
      transformDataToGrid(statics?.dailyCounts, currentDate.getFullYear(), currentDate.getMonth()),
    [statics?.dailyCounts, currentDate],
  );

  return (
    <Paper sx={styles.container}>
      {/* Month/Year Header */}
      <Box sx={styles.header}>
        <Typography sx={styles.monthTitle}>
          {MONTH_LABELS[currentDate.getMonth()]} {currentDate.getFullYear()}
        </Typography>
      </Box>

      {/* Calendar Grid */}
      <Box sx={styles.calendarContainer}>
        <Box>
          <Box sx={styles.calendarGrid}>
            {calendarData.map((week, weekIndex) => (
              <Box key={weekIndex} sx={styles.weekRow}>
                {week.map((taskCount, dayIndex) => {
                  const dayNumber = dayNumbers[weekIndex][dayIndex];
                  const cellIndex = weekIndex * 7 + dayIndex;
                  const isCurrentMonth =
                    cellIndex >= firstDay && cellIndex < firstDay + daysInMonth;
                  const color = getColorIntensity(taskCount);

                  return (
                    <Box
                      key={dayIndex}
                      sx={styles.dayCell(isCurrentMonth, taskCount, color)}
                      aria-label={`Day ${dayNumber}, ${taskCount} tasks completed`}
                      role="button"
                      tabIndex={isCurrentMonth ? 0 : -1}
                    >
                      {dayNumber}
                    </Box>
                  );
                })}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Color Legend */}
      <Box sx={styles.legend}>
        <Typography sx={{ ...styles.legendText, mr: 1 }}>Less</Typography>
        {[0, 3, 6, 9, 12].map((level) => (
          <Box
            key={level}
            sx={styles.legendBox(getColorIntensity(level))}
            aria-label={`${level} tasks`}
          />
        ))}
        <Typography sx={{ ...styles.legendText, ml: 1 }}>More</Typography>
      </Box>

      {/* Total Count Footer */}
      <Box sx={styles.footer}>
        <Typography sx={styles.totalText}>
          Total: <strong>{statics.total}</strong> completed!
        </Typography>
      </Box>
    </Paper>
  );
};

// Default export for backward compatibility
export default TaskCountHeatmap;

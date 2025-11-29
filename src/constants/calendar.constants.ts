/**
 * Calendar Constants
 * Constants used throughout the calendar functionality
 */

/**
 * Month labels for calendar display
 * Short 3-letter month abbreviations
 */
export const MONTH_LABELS = [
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
 * Type for month labels
 */
export type MonthLabel = (typeof MONTH_LABELS)[number];

/**
 * Get month label by index (0-11)
 * @param index - Month index (0 = January, 11 = December)
 * @returns Month label or undefined if index is out of range
 */
export const getMonthLabel = (index: number): MonthLabel | undefined => {
  return MONTH_LABELS[index];
};

/**
 * Get month index by label
 * @param label - Month label (e.g., 'Jan', 'Feb')
 * @returns Month index (0-11) or -1 if not found
 */
export const getMonthIndex = (label: MonthLabel): number => {
  return MONTH_LABELS.indexOf(label);
};

/**
 * Calendar view modes
 */
export enum CalendarView {
  MONTH = 'month',
  WEEK = 'week',
  DAY = 'day',
  LIST = 'list',
}

/**
 * Days of the week
 */
export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

/**
 * Short weekday labels
 */
export const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/**
 * Type for weekdays
 */
export type Weekday = (typeof WEEKDAYS)[number];
export type WeekdayShort = (typeof WEEKDAYS_SHORT)[number];

/**
 * Calendar event colors
 */
export const EVENT_COLORS = {
  TASK: '#4CAF50',
  REMINDER: '#FF9800',
  GOAL: '#2196F3',
  IDEA: '#9C27B0',
  PERSONAL: '#E91E63',
  DEFAULT: '#757575',
} as const;

/**
 * Type for event colors
 */
export type EventColorKey = keyof typeof EVENT_COLORS;
export type EventColor = (typeof EVENT_COLORS)[EventColorKey];

/**
 * Calendar configuration
 */
export const CALENDAR_CONFIG = {
  DEFAULT_VIEW: CalendarView.MONTH,
  WEEK_STARTS_ON: 1, // 0 = Sunday, 1 = Monday
  SHOW_WEEKENDS: true,
  MIN_HOUR: 0,
  MAX_HOUR: 24,
  SLOT_DURATION: 30, // minutes
  EVENT_LIMIT: 3, // max events to show before "+X more"
} as const;

/**
 * Type for calendar configuration
 */
export type CalendarConfig = typeof CALENDAR_CONFIG;

/**
 * Date format patterns
 */
export const CALENDAR_DATE_FORMATS = {
  FULL_DATE: 'MMMM d, yyyy',
  SHORT_DATE: 'MMM d',
  TIME_12H: 'h:mm a',
  TIME_24H: 'HH:mm',
  MONTH_YEAR: 'MMMM yyyy',
  DAY_MONTH: 'd MMM',
  ISO_DATE: 'yyyy-MM-dd',
} as const;

/**
 * Type for date format keys
 */
export type DateFormatKey = keyof typeof CALENDAR_DATE_FORMATS;

/**
 * Heatmap intensity levels
 */
export const HEATMAP_LEVELS = {
  NONE: 0,
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
  VERY_HIGH: 4,
} as const;

/**
 * Type for heatmap levels
 */
export type HeatmapLevel = (typeof HEATMAP_LEVELS)[keyof typeof HEATMAP_LEVELS];

/**
 * Get heatmap color based on level
 * @param level - Heatmap intensity level
 * @param isDarkMode - Whether dark mode is enabled
 * @returns Color string for the heatmap level
 */
export const getHeatmapColor = (level: HeatmapLevel, isDarkMode = false): string => {
  const colors = isDarkMode
    ? ['#1a1a1a', '#1e4d2b', '#2d7a3e', '#3ca750', '#4bd462']
    : ['#ebedf0', '#c6e48b', '#7bc96f', '#239a3b', '#196127'];

  return colors[level] || colors[0];
};

/**
 * Task priority levels
 */
export const TASK_PRIORITY = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
  URGENT: 3,
} as const;

/**
 * Type for task priority
 */
export type TaskPriority = (typeof TASK_PRIORITY)[keyof typeof TASK_PRIORITY];

/**
 * Get priority label
 * @param priority - Task priority level
 * @returns Human-readable priority label
 */
export const getPriorityLabel = (priority: TaskPriority): string => {
  const labels: Record<TaskPriority, string> = {
    [TASK_PRIORITY.LOW]: 'Low',
    [TASK_PRIORITY.MEDIUM]: 'Medium',
    [TASK_PRIORITY.HIGH]: 'High',
    [TASK_PRIORITY.URGENT]: 'Urgent',
  };

  return labels[priority];
};

// Default export for backward compatibility
export default {
  MONTH_LABELS,
  WEEKDAYS,
  WEEKDAYS_SHORT,
  EVENT_COLORS,
  CALENDAR_CONFIG,
  CALENDAR_DATE_FORMATS,
  HEATMAP_LEVELS,
  TASK_PRIORITY,
  CalendarView,
  getMonthLabel,
  getMonthIndex,
  getHeatmapColor,
  getPriorityLabel,
};

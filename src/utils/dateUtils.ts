/**
 * Date Utilities
 * Date formatting and manipulation utilities
 */

import {
  format,
  formatDistanceToNow,
  differenceInCalendarDays,
  isToday,
  isYesterday,
  isThisWeek,
  parseISO,
  isValid,
} from 'date-fns';

// Types and values
import {
  DateGroup,
  DueDateStatus,
  DATE_FORMATS,
  type DateInput,
  type RelativeTimeOptions,
  type DateSortOrder,
} from '@/types/date.types';

// Re-export types for backward compatibility
export { DateGroup, DueDateStatus, DATE_FORMATS };
export type { DateInput };

// ============================================
// Helper Functions
// ============================================

/**
 * Safely parse date input to Date object
 * @param date - Date input
 * @returns Date object or null if invalid
 */
const parseDate = (date: DateInput): Date | null => {
  if (!date) return null;

  let parsedDate: Date;

  if (date instanceof Date) {
    parsedDate = date;
  } else if (typeof date === 'string') {
    parsedDate = parseISO(date);
  } else if (typeof date === 'number') {
    parsedDate = new Date(date);
  } else {
    return null;
  }

  return isValid(parsedDate) ? parsedDate : null;
};

// ============================================
// Formatting Functions
// ============================================

/**
 * Format date with default format
 * @param date - Date to format
 * @param formatStr - Optional format string
 * @returns Formatted date string
 */
export const formatDate = (date: DateInput, formatStr: string = DATE_FORMATS.SHORT): string => {
  const parsedDate = parseDate(date);
  if (!parsedDate) return '';

  try {
    return format(parsedDate, formatStr);
  } catch (error) {
    console.error('Date formatting error:', error);
    return '';
  }
};

/**
 * Format time only
 * @param date - Date to format
 * @param use24Hour - Use 24-hour format
 * @returns Formatted time string
 */
export const formatTime = (date: DateInput, use24Hour = false): string => {
  const parsedDate = parseDate(date);
  if (!parsedDate) return '';

  const formatStr = use24Hour ? DATE_FORMATS.TIME_24 : DATE_FORMATS.TIME;
  return format(parsedDate, formatStr);
};

/**
 * Format date as relative time (e.g., "2 hours ago")
 * @param date - Date to format
 * @param options - Formatting options
 * @returns Relative time string
 */
export const formatRelativeDate = (date: DateInput, options?: RelativeTimeOptions): string => {
  const parsedDate = parseDate(date);
  if (!parsedDate) return '';

  try {
    return formatDistanceToNow(parsedDate, {
      addSuffix: options?.addSuffix ?? true,
      locale: options?.locale,
      includeSeconds: options?.includeSeconds,
    });
  } catch (error) {
    console.error('Relative date formatting error:', error);
    return '';
  }
};

/**
 * Format due date with contextual message
 * @param dueDate - Due date to format
 * @returns Formatted due date message
 */
export const formatDueDate = (dueDate: DateInput): string => {
  const parsedDate = parseDate(dueDate);
  if (!parsedDate) return '';

  const now = new Date();
  const diffDays = differenceInCalendarDays(parsedDate, now);

  if (diffDays < 0) {
    const days = Math.abs(diffDays);
    return `Overdue ${days} day${days !== 1 ? 's' : ''} ago`;
  }
  if (diffDays === 0) {
    return 'Due today';
  }
  if (diffDays === 1) {
    return 'Due tomorrow';
  }
  if (diffDays <= 7) {
    return `Due in ${diffDays} days`;
  }
  return `Due on ${formatDate(parsedDate)}`;
};

/**
 * Format date for HTML input elements
 * @param date - Date to format
 * @returns Formatted date string for input
 */
export const formatDateForInput = (date: DateInput): string => {
  const parsedDate = parseDate(date);
  if (!parsedDate) return '';

  return format(parsedDate, DATE_FORMATS.INPUT);
};

/**
 * Format date with both date and time
 * @param date - Date to format
 * @param useLongFormat - Use long format
 * @returns Formatted datetime string
 */
export const formatDateTime = (date: DateInput, useLongFormat = false): string => {
  const parsedDate = parseDate(date);
  if (!parsedDate) return '';

  const formatStr = useLongFormat ? DATE_FORMATS.DATETIME_LONG : DATE_FORMATS.DATETIME;
  return format(parsedDate, formatStr);
};

// ============================================
// Grouping Functions
// ============================================

/**
 * Get date group category for a date
 * @param date - Date to categorize
 * @returns Date group category
 */
export const getDateGroup = (date: DateInput): DateGroup => {
  const parsedDate = parseDate(date);
  if (!parsedDate) return DateGroup.OLDER;

  if (isToday(parsedDate)) return DateGroup.TODAY;
  if (isYesterday(parsedDate)) return DateGroup.YESTERDAY;
  if (isThisWeek(parsedDate, { weekStartsOn: 1 })) return DateGroup.THIS_WEEK;

  // Check if in current month
  const now = new Date();
  if (parsedDate.getMonth() === now.getMonth() && parsedDate.getFullYear() === now.getFullYear()) {
    return DateGroup.THIS_MONTH;
  }

  return DateGroup.OLDER;
};

/**
 * Get due date status
 * @param dueDate - Due date to check
 * @returns Due date status
 */
export const getDueDateStatus = (dueDate?: DateInput | null): DueDateStatus => {
  if (!dueDate) return DueDateStatus.NO_DUE_DATE;

  const parsedDate = parseDate(dueDate);
  if (!parsedDate) return DueDateStatus.NO_DUE_DATE;

  const now = new Date();
  const diffDays = differenceInCalendarDays(parsedDate, now);

  if (diffDays < 0) return DueDateStatus.OVERDUE;
  if (diffDays === 0) return DueDateStatus.TODAY;
  if (diffDays === 1) return DueDateStatus.TOMORROW;
  return DueDateStatus.UPCOMING;
};

// ============================================
// Utility Functions
// ============================================

/**
 * Check if a date is overdue
 * @param dueDate - Due date to check
 * @returns True if overdue
 */
export const isOverdue = (dueDate?: DateInput | null): boolean => {
  return getDueDateStatus(dueDate) === DueDateStatus.OVERDUE;
};

/**
 * Check if a date is due soon (within 3 days)
 * @param dueDate - Due date to check
 * @param daysThreshold - Number of days to consider "soon"
 * @returns True if due soon
 */
export const isDueSoon = (dueDate?: DateInput | null, daysThreshold = 3): boolean => {
  if (!dueDate) return false;

  const parsedDate = parseDate(dueDate);
  if (!parsedDate) return false;

  const diffDays = differenceInCalendarDays(parsedDate, new Date());
  return diffDays >= 0 && diffDays <= daysThreshold;
};

/**
 * Sort dates in ascending order
 * @param dates - Array of dates
 * @returns Sorted dates
 */
export const sortDatesAscending = (dates: DateInput[]): Date[] => {
  return dates
    .map((date) => parseDate(date))
    .filter((date): date is Date => date !== null)
    .sort((a, b) => a.getTime() - b.getTime());
};

/**
 * Sort dates in descending order
 * @param dates - Array of dates
 * @returns Sorted dates
 */
export const sortDatesDescending = (dates: DateInput[]): Date[] => {
  return dates
    .map((date) => parseDate(date))
    .filter((date): date is Date => date !== null)
    .sort((a, b) => b.getTime() - a.getTime());
};

/**
 * Sort dates with configurable order
 * @param dates - Array of dates
 * @param order - Sort order ('asc' or 'desc')
 * @returns Sorted dates
 */
export const sortDates = (dates: DateInput[], order: DateSortOrder = 'asc'): Date[] => {
  return order === 'asc' ? sortDatesAscending(dates) : sortDatesDescending(dates);
};

/**
 * Get days between two dates
 * @param startDate - Start date
 * @param endDate - End date
 * @returns Number of days between dates
 */
export const getDaysBetween = (startDate: DateInput, endDate: DateInput): number | null => {
  const start = parseDate(startDate);
  const end = parseDate(endDate);

  if (!start || !end) return null;

  return differenceInCalendarDays(end, start);
};

/**
 * Check if a date is valid
 * @param date - Date to validate
 * @returns True if valid date
 */
export const isValidDate = (date: DateInput): boolean => {
  return parseDate(date) !== null;
};

/**
 * Parse and validate date input
 * @param date - Date input to parse
 * @returns Parsed Date object or null
 */
export const safeParseDate = parseDate;

/**
 * Note type for grouping
 */
interface NoteWithDate {
  createdAt: DateInput;
  [key: string]: unknown;
}

/**
 * Group notes by date
 * @param notes - Array of notes with createdAt property
 * @returns Object with date groups as keys and notes as values
 */
export const groupNotesByDate = <T extends NoteWithDate>(notes: T[]): Record<string, T[]> => {
  const groups: Record<string, T[]> = {
    [DateGroup.TODAY]: [],
    [DateGroup.YESTERDAY]: [],
    [DateGroup.THIS_WEEK]: [],
    [DateGroup.THIS_MONTH]: [],
    [DateGroup.OLDER]: [],
  };

  notes.forEach((note) => {
    if (note?.createdAt) {
      const group = getDateGroup(note.createdAt);
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(note);
    }
  });

  // Remove empty groups
  Object.keys(groups).forEach((key) => {
    if (groups[key].length === 0) {
      delete groups[key];
    }
  });

  return groups;
};

// ============================================
// Exports
// ============================================

export default {
  formatDate,
  formatTime,
  formatRelativeDate,
  formatDueDate,
  formatDateForInput,
  formatDateTime,
  getDateGroup,
  getDueDateStatus,
  isOverdue,
  isDueSoon,
  sortDates,
  sortDatesAscending,
  sortDatesDescending,
  getDaysBetween,
  isValidDate,
  safeParseDate,
  groupNotesByDate,
};

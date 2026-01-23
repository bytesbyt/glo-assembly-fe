/**
 * Date Types
 * Type definitions for date utilities and date-related functionality
 */

import type { DateRange } from '@/models/calendar.model';

import type { Locale } from 'date-fns/locale';

// ============================================
// Date Ranges
// ============================================

// Note: DateRange is defined in @/models/calendar.model.ts
// as it's specific to calendar domain

// ============================================
// Core Types
// ============================================

/**
 * Date input type - accepts Date object, string, or timestamp
 */
export type DateInput = Date | string | number;

/**
 * Date format options
 */
export interface DateFormatOptions {
  locale?: Locale;
  includeTime?: boolean;
  shortFormat?: boolean;
  use24Hour?: boolean;
}

// ============================================
// Date Grouping
// ============================================

/**
 * Date group categories for grouping dates
 */
export enum DateGroup {
  TODAY = 'Today',
  YESTERDAY = 'Yesterday',
  THIS_WEEK = 'Previous 7 Days',
  THIS_MONTH = 'This Month',
  OLDER = 'Older',
}

/**
 * Due date status
 */
export enum DueDateStatus {
  OVERDUE = 'overdue',
  TODAY = 'today',
  TOMORROW = 'tomorrow',
  UPCOMING = 'upcoming',
  NO_DUE_DATE = 'no_due_date',
}

// ============================================
// Date Formats
// ============================================

/**
 * Standard date format strings
 */
export interface DateFormats {
  SHORT: string;
  LONG: string;
  TIME: string;
  TIME_24: string;
  DATETIME: string;
  DATETIME_LONG: string;
  ISO: string;
  INPUT: string;
  MONTH_YEAR: string;
  DAY_MONTH: string;
}

/**
 * Default date formats constant type
 */
export const DATE_FORMATS: Readonly<DateFormats> = {
  SHORT: 'M/d/yyyy',
  LONG: 'MMMM d, yyyy',
  TIME: 'hh:mm a',
  TIME_24: 'HH:mm',
  DATETIME: 'M/d/yyyy hh:mm a',
  DATETIME_LONG: 'MMMM d, yyyy hh:mm a',
  ISO: "yyyy-MM-dd'T'HH:mm:ss",
  INPUT: 'yyyy-MM-dd',
  MONTH_YEAR: 'MMMM yyyy',
  DAY_MONTH: 'MMM d',
} as const;

/**
 * Predefined date range options
 */
export enum DateRangePreset {
  TODAY = 'today',
  YESTERDAY = 'yesterday',
  THIS_WEEK = 'this_week',
  LAST_WEEK = 'last_week',
  THIS_MONTH = 'this_month',
  LAST_MONTH = 'last_month',
  THIS_QUARTER = 'this_quarter',
  LAST_QUARTER = 'last_quarter',
  THIS_YEAR = 'this_year',
  LAST_YEAR = 'last_year',
  CUSTOM = 'custom',
}

/**
 * Date range with preset option
 */
export interface DateRangeSelection {
  preset?: DateRangePreset;
  range?: DateRange;
  label?: string;
}

// ============================================
// Calendar Types
// ============================================

/**
 * Day of week (0 = Sunday, 6 = Saturday)
 */
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Week start configuration
 */
export interface WeekStartConfig {
  weekStartsOn: DayOfWeek;
  locale?: Locale;
}

/**
 * Calendar date information
 */
export interface CalendarDate {
  date: Date;
  isToday: boolean;
  isWeekend: boolean;
  isCurrentMonth: boolean;
  isPast: boolean;
  isFuture: boolean;
  dayOfWeek: DayOfWeek;
  weekNumber: number;
}

// ============================================
// Time Types
// ============================================

/**
 * Time unit for calculations
 */
export type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks' | 'months' | 'years';

/**
 * Duration between dates
 */
export interface Duration {
  value: number;
  unit: TimeUnit;
}

/**
 * Time zone configuration
 */
export interface TimeZoneConfig {
  timeZone?: string;
  displayTimeZone?: boolean;
  convertToLocal?: boolean;
}

// ============================================
// Validation Types
// ============================================

/**
 * Date validation result
 */
export interface DateValidationResult {
  isValid: boolean;
  error?: string;
  parsedDate?: Date;
}

/**
 * Date validation options
 */
export interface DateValidationOptions {
  minDate?: DateInput;
  maxDate?: DateInput;
  allowPast?: boolean;
  allowFuture?: boolean;
  allowToday?: boolean;
  required?: boolean;
}

// ============================================
// Formatting Types
// ============================================

/**
 * Relative time format options
 */
export interface RelativeTimeOptions {
  addSuffix?: boolean;
  locale?: Locale;
  includeSeconds?: boolean;
  strict?: boolean;
}

/**
 * Due date format result
 */
export interface DueDateFormat {
  text: string;
  status: DueDateStatus;
  isOverdue: boolean;
  daysUntilDue?: number;
}

// ============================================
// Utility Types
// ============================================

/**
 * Sort order for date sorting
 */
export type DateSortOrder = 'asc' | 'desc';

/**
 * Date comparison result
 */
export enum DateComparison {
  BEFORE = -1,
  EQUAL = 0,
  AFTER = 1,
}

/**
 * Business day options
 */
export interface BusinessDayOptions {
  excludeWeekends?: boolean;
  holidays?: Date[];
  customWorkDays?: DayOfWeek[];
}

/**
 * Recurring date pattern
 */
export interface RecurringDatePattern {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number;
  startDate: DateInput;
  endDate?: DateInput;
  occurrences?: number;
  daysOfWeek?: DayOfWeek[];
  dayOfMonth?: number;
  monthOfYear?: number;
}

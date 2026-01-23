/**
 * Calendar and Statistics Domain Model
 * Defines calendar-related types, events, and statistics
 */

import { NoteCategory, type Note } from './note.model';

// Calendar event types
export enum EventType {
  TASK = 'task',
  REMINDER = 'reminder',
  GOAL = 'goal',
  MEETING = 'meeting',
  DEADLINE = 'deadline',
}

// Calendar event
export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: Date | string;
  end?: Date | string;
  allDay?: boolean;
  type: EventType;
  category?: NoteCategory;
  color?: string;
  noteId?: string; // Reference to associated note
  isCompleted?: boolean;
  recurringRule?: RecurringRule;
}

// Recurring event rules
export interface RecurringRule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number; // Every n days/weeks/months/years
  endDate?: Date | string;
  daysOfWeek?: number[]; // 0 = Sunday, 6 = Saturday
  dayOfMonth?: number;
}

// Calendar view types
export enum CalendarView {
  MONTH = 'dayGridMonth',
  WEEK = 'timeGridWeek',
  DAY = 'timeGridDay',
  LIST = 'listWeek',
}

// Date range for calendar queries
export interface DateRange {
  start: Date | string;
  end: Date | string;
}

// Calendar statistics
export interface CalendarStatistics {
  dailyCounts: DailyCount;
  monthlyNotes: Note[];
  total: number;
  completedCount: number;
  pendingCount: number;
  overdueCount: number;
  categories: CategoryStatistics[];
}

// Daily task count (for heatmap)
export type DailyCount = Record<string, number>; // date string -> count

// Category-based statistics
export interface CategoryStatistics {
  category: NoteCategory;
  total: number;
  completed: number;
  pending: number;
  percentage: number;
}

// Monthly statistics
export interface MonthlyStatistics {
  year: number;
  month: number; // 1-12
  totalTasks: number;
  completedTasks: number;
  totalReminders: number;
  completedReminders: number;
  dailyAverage: number;
  weeklyPattern: WeeklyPattern;
  peakDay: string; // Day with most completions
  categories: CategoryStatistics[];
}

// Weekly pattern analysis
export interface WeeklyPattern {
  sunday: number;
  monday: number;
  tuesday: number;
  wednesday: number;
  thursday: number;
  friday: number;
  saturday: number;
}

// Heatmap data point
export interface HeatmapData {
  date: string; // YYYY-MM-DD format
  count: number;
  level: HeatmapLevel;
  details?: {
    completed: number;
    created: number;
    categories: Record<NoteCategory, number>;
  };
}

// Heatmap intensity levels
export enum HeatmapLevel {
  EMPTY = 0,
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
  VERY_HIGH = 4,
}

// Calendar filters
export interface CalendarFilters {
  categories?: NoteCategory[];
  types?: EventType[];
  isCompleted?: boolean;
  dateRange?: DateRange;
  searchQuery?: string;
}

// Task board column (for Kanban view)
export interface TaskBoardColumn {
  id: string;
  title: string;
  tasks: Note[];
  color?: string;
  order: number;
}

// Task board configuration
export interface TaskBoard {
  columns: TaskBoardColumn[];
  filters: CalendarFilters;
}

// Helper functions
export const getHeatmapLevel = (count: number): HeatmapLevel => {
  if (count === 0) return HeatmapLevel.EMPTY;
  if (count <= 2) return HeatmapLevel.LOW;
  if (count <= 5) return HeatmapLevel.MEDIUM;
  if (count <= 8) return HeatmapLevel.HIGH;
  return HeatmapLevel.VERY_HIGH;
};

export const getHeatmapColor = (level: HeatmapLevel, isDarkMode: boolean): string => {
  const colors = isDarkMode
    ? {
        [HeatmapLevel.EMPTY]: 'transparent',
        [HeatmapLevel.LOW]: '#aad6da',
        [HeatmapLevel.MEDIUM]: '#66b8c7',
        [HeatmapLevel.HIGH]: '#34aec4',
        [HeatmapLevel.VERY_HIGH]: '#0081ac',
      }
    : {
        [HeatmapLevel.EMPTY]: 'transparent',
        [HeatmapLevel.LOW]: '#c3cef4',
        [HeatmapLevel.MEDIUM]: '#8ea5e7',
        [HeatmapLevel.HIGH]: '#5078e5',
        [HeatmapLevel.VERY_HIGH]: '#0943e5',
      };
  return colors[level];
};

export const formatDateForCalendar = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toISOString().split('T')[0]; // YYYY-MM-DD format
};

export const getMonthName = (month: number, locale = 'ko-KR'): string => {
  const date = new Date(2024, month - 1, 1); // month is 1-12
  return date.toLocaleDateString(locale, { month: 'long' });
};

export const getDayName = (dayIndex: number, locale = 'ko-KR'): string => {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return days[dayIndex];
};

export const isToday = (date: Date | string): boolean => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  return (
    dateObj.getFullYear() === today.getFullYear() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getDate() === today.getDate()
  );
};

export const isSameMonth = (date1: Date | string, date2: Date | string): boolean => {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth();
};

// Convert Note to CalendarEvent
export const noteToCalendarEvent = (note: Note): CalendarEvent | null => {
  if (!note.completion?.dueDate) return null;

  return {
    id: note._id,
    title: note.title,
    description: note.content,
    start: note.completion.dueDate,
    type: note.category.name === NoteCategory.TASK ? EventType.TASK : EventType.REMINDER,
    category: note.category.name,
    color: note.category.color,
    noteId: note._id,
    isCompleted: note.completion.isCompleted,
    allDay: true,
  };
};

// Calendar constants
export const CALENDAR_CONSTANTS = {
  DEFAULT_VIEW: CalendarView.MONTH,
  MIN_EVENT_DURATION: 30, // minutes
  DEFAULT_EVENT_COLOR: '#3378FF',
  WEEKDAYS: ['일', '월', '화', '수', '목', '금', '토'],
  MONTHS: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  MAX_EVENTS_PER_DAY: 10,
  HEATMAP_MONTHS_SHOWN: 12,
} as const;

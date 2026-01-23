/**
 * Calendar Feature Types
 * Types specific to calendar feature
 */

import {
  type CalendarStatistics,
  type CalendarEvent,
  type HeatmapData,
  type CalendarFilters,
  TaskBoardColumn,
} from '@/models/calendar.model';
import type { Note, NoteCategory } from '@/models/note.model';

// Re-export for external use
export type {
  CalendarEvent,
  HeatmapData,
  TaskBoardColumn,
  CalendarFilters,
} from '@/models/calendar.model';

// ============================================
// State Types
// ============================================

/**
 * Calendar view state
 */
export interface CalendarViewState {
  currentDate: Date;
  view: CalendarViewType;
  selectedDate: Date | null;
  showWeekends: boolean;
  showCompleted: boolean;
  filters: CalendarFilters;
}

/**
 * Calendar view types
 */
export type CalendarViewType = 'month' | 'week' | 'day' | 'agenda';

// ============================================
// Event Types
// ============================================

/**
 * Event click info
 */
export interface EventClickInfo {
  event: CalendarEvent;
  jsEvent: MouseEvent;
  view: unknown; // FullCalendar view object - specific type depends on FullCalendar version
}

/**
 * Date click info
 */
export interface DateClickInfo {
  date: Date;
  dateStr: string;
  allDay: boolean;
  jsEvent: MouseEvent;
  view: unknown; // FullCalendar view object - specific type depends on FullCalendar version
}

/**
 * Event drop info (for drag and drop)
 */
export interface EventDropInfo {
  event: CalendarEvent;
  delta: {
    days: number;
    milliseconds: number;
  };
  revert: () => void;
}

// ============================================
// Component Props Types
// ============================================

/**
 * Main calendar component props
 */
export interface MainCalendarProps {
  statics: CalendarStatistics;
  currentDate: Date;
  onDateChange: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
  onDateClick?: (date: Date) => void;
  onEventDrop?: (eventId: string, newDate: Date) => void;
}

/**
 * Calendar sidebar component props
 */
export interface CalendarSidebarProps {
  statics: CalendarStatistics;
  currentDate: Date;
  onCategoryFilter?: (category: NoteCategory) => void;
  selectedCategories?: NoteCategory[];
}

/**
 * Mini calendar component props
 */
export interface MiniCalendarProps {
  currentDate: Date;
  onDateSelect: (date: Date) => void;
  highlightedDates?: Date[];
  markedDates?: Record<string, { count: number; color: string }>;
}

/**
 * Task board component props
 */
export interface TaskBoardProps {
  tasks: Note[];
  onTaskClick?: (task: Note) => void;
  onTaskComplete?: (taskId: string, isCompleted: boolean) => void;
  onTaskMove?: (taskId: string, newStatus: TaskStatus) => void;
}

/**
 * Task count heatmap props
 */
export interface TaskCountHeatmapProps {
  data: HeatmapData[];
  year: number;
  month: number;
  onCellClick?: (date: string, count: number) => void;
}

/**
 * Event modal props
 */
export interface EventModalProps {
  open: boolean;
  event: CalendarEvent | null;
  onClose: () => void;
  onEdit?: (noteId: string) => void;
  onDelete?: (noteId: string) => void;
  onComplete?: (noteId: string, isCompleted: boolean) => void;
}

/**
 * Search bar props
 */
export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: () => void;
  placeholder?: string;
}

// ============================================
// Data Types
// ============================================

/**
 * Task status for Kanban board
 */
export type TaskStatus = 'todo' | 'in-progress' | 'done' | 'archived';

/**
 * Calendar statistics by period
 */
export interface PeriodStatistics {
  daily: Record<string, number>;
  weekly: Record<string, number>;
  monthly: number;
  total: number;
}

// ============================================
// API Types
// ============================================

/**
 * Get calendar data request
 */
export interface GetCalendarDataRequest {
  year: number;
  month: number;
  includeCompleted?: boolean;
}

/**
 * Calendar data response
 */
export interface CalendarDataResponse {
  events: CalendarEvent[];
  statistics: CalendarStatistics;
  heatmapData: HeatmapData[];
}

// ============================================
// Hook Return Types
// ============================================

/**
 * useCalendar hook return type
 */
export interface UseCalendarReturn {
  currentDate: Date;
  view: CalendarViewType;
  events: CalendarEvent[];
  statistics: CalendarStatistics;
  loading: boolean;
  error: string | null;
  changeDate: (date: Date) => void;
  changeView: (view: CalendarViewType) => void;
  refreshData: () => void;
  handleEventClick: (event: CalendarEvent) => void;
  handleDateClick: (date: Date) => void;
}

/**
 * useCalendarEvents hook return type
 */
export interface UseCalendarEventsReturn {
  events: CalendarEvent[];
  loading: boolean;
  error: string | null;
  fetchEvents: (year: number, month: number) => Promise<void>;
  updateEvent: (eventId: string, updates: Partial<CalendarEvent>) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
}

/**
 * useHeatmap hook return type
 */
export interface UseHeatmapReturn {
  data: HeatmapData[];
  loading: boolean;
  getColorForLevel: (level: number) => string;
  getTooltipContent: (data: HeatmapData) => string;
}

// ============================================
// Utility Types & Constants
// ============================================

/**
 * Calendar configuration
 */
export interface CalendarConfig {
  defaultView: CalendarViewType;
  firstDayOfWeek: 0 | 1; // 0 = Sunday, 1 = Monday
  weekendDays: number[]; // [0, 6] for Sunday and Saturday
  businessHours: {
    start: string; // "09:00"
    end: string; // "17:00"
  };
  slotDuration: string; // "00:30:00"
  slotLabelInterval: string; // "01:00:00"
  eventTimeFormat: string; // "HH:mm"
  dayHeaderFormat: string; // "ddd M/D"
}

/**
 * Calendar theme colors
 */
export interface CalendarTheme {
  today: string;
  weekend: string;
  selected: string;
  hover: string;
  eventColors: Record<NoteCategory, string>;
  heatmapColors: {
    empty: string;
    low: string;
    medium: string;
    high: string;
    veryHigh: string;
  };
}

/**
 * Date formatter options
 */
export interface DateFormatOptions {
  dateFormat: string; // "YYYY-MM-DD"
  timeFormat: string; // "HH:mm"
  dayFormat: string; // "ddd"
  monthFormat: string; // "MMMM YYYY"
  locale?: string; // "ko-KR"
}

/**
 * Calendar action types for reducer
 */
export enum CalendarActionType {
  SET_DATE = 'calendar/setDate',
  SET_VIEW = 'calendar/setView',
  SET_FILTER = 'calendar/setFilter',
  FETCH_EVENTS_START = 'calendar/fetchEventsStart',
  FETCH_EVENTS_SUCCESS = 'calendar/fetchEventsSuccess',
  FETCH_EVENTS_FAILURE = 'calendar/fetchEventsFailure',
  UPDATE_EVENT = 'calendar/updateEvent',
  DELETE_EVENT = 'calendar/deleteEvent',
  SELECT_DATE = 'calendar/selectDate',
  CLEAR_SELECTION = 'calendar/clearSelection',
}

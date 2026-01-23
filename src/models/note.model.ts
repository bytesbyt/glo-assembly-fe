/**
 * Note Domain Model
 * Defines all note-related types, interfaces, and constants
 */

// Note categories enumeration
export enum NoteCategory {
  TASK = 'Task',
  IDEA = 'Idea',
  REMINDER = 'Reminder',
  WORK = 'Work',
  GOAL = 'Goal',
  PERSONAL = 'Personal',
  OTHER = 'Other',
}

// Category metadata
export interface CategoryInfo {
  name: NoteCategory;
  color: string;
}

// Note completion tracking
export interface NoteCompletion {
  dueDate: Date | string;
  isCompleted: boolean;
  completedAt?: Date | string | null;
}

// Main Note interface
export interface Note {
  _id: string;
  userId: string;
  title: string;
  content: string;
  images: string[];
  category: CategoryInfo;
  completion?: NoteCompletion;
  createdAt: Date | string;
  updatedAt: Date | string;
}

// Create note DTO
export interface CreateNoteDTO {
  title: string;
  content: string;
  images?: string[];
  category: CategoryInfo | { name: NoteCategory };
  completion?: Omit<NoteCompletion, 'completedAt'>;
}

// Create note with AI suggestion DTO
export interface CreateNoteWithAIDTO {
  content: string;
  images?: string[];
}

// Update note DTO
export interface UpdateNoteDTO {
  title?: string;
  content?: string;
  images?: string[];
  category?: CategoryInfo;
  completion?: Partial<NoteCompletion>;
}

// AI suggestion response
export interface AISuggestion {
  category: NoteCategory;
  title: string;
  priority?: 'High' | 'Medium' | 'Low';
  dueDate?: string | null;
}

// AI suggestion result
export interface AISuggestionResult {
  parsed: AISuggestion;
  trimmedContent: string;
  validatedImages: string[];
}

// Note filters
export interface NoteFilters {
  category?: NoteCategory;
  isCompleted?: boolean;
  userId?: string;
  startDate?: Date | string;
  endDate?: Date | string;
}

// Note statistics
export interface NoteStatistics {
  dailyCounts: Record<string, number>;
  monthlyNotes: Note[];
  total: number;
}

// Calendar statistics query
export interface CalendarQuery {
  year: number;
  month: number;
}

// Category color mapping
export const CATEGORY_COLORS: Record<NoteCategory, string> = {
  [NoteCategory.TASK]: '#3378FF',
  [NoteCategory.IDEA]: '#63B6FF',
  [NoteCategory.REMINDER]: '#FD7642',
  [NoteCategory.WORK]: '#00B380',
  [NoteCategory.GOAL]: '#7448F7',
  [NoteCategory.PERSONAL]: '#FF8BB7',
  [NoteCategory.OTHER]: '#F5C3BD',
} as const;

// Categories that require completion tracking
export const CATEGORIES_WITH_DATES = [NoteCategory.TASK, NoteCategory.REMINDER] as const;

// Type guards
export const requiresCompletion = (category: NoteCategory): boolean => {
  return CATEGORIES_WITH_DATES.includes(category);
};

export const isTaskOrReminder = (note: Note): boolean => {
  return CATEGORIES_WITH_DATES.includes(note.category.name);
};

export const hasValidCompletion = (
  note: Note,
): note is Note & Required<Pick<Note, 'completion'>> => {
  return note.completion !== undefined && note.completion !== null;
};

export const isCompleted = (note: Note): boolean => {
  return hasValidCompletion(note) && note.completion.isCompleted === true;
};

export const isOverdue = (note: Note): boolean => {
  if (!hasValidCompletion(note) || note.completion.isCompleted) {
    return false;
  }
  const dueDate = new Date(note.completion.dueDate);
  return dueDate < new Date();
};

// Helper functions
export const getCategoryColor = (category: NoteCategory): string => {
  return CATEGORY_COLORS[category] || CATEGORY_COLORS[NoteCategory.OTHER];
};

export const formatNoteDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Priority to days mapping (for AI suggestions)
export const PRIORITY_DAYS = {
  High: 1,
  Medium: 3,
  Low: 7,
  Default: 3,
} as const;

// Note constants
export const NOTE_CONSTANTS = {
  MAX_TITLE_LENGTH: 200,
  MAX_CONTENT_LENGTH: 10000,
  MAX_IMAGES: 5,
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  SUPPORTED_IMAGE_FORMATS: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
  DEFAULT_CATEGORY: NoteCategory.OTHER,
  EXCERPT_LENGTH: 150,
} as const;

// Validation helpers
export const validateImageUrl = (url: string): boolean => {
  return /^https:\/\/res\.cloudinary\.com\//.test(url);
};

export const truncateContent = (
  content: string,
  maxLength: number = NOTE_CONSTANTS.EXCERPT_LENGTH,
): string => {
  if (content.length <= maxLength) return content;
  return `${content.substring(0, maxLength).trim()}...`;
};

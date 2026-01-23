/**
 * Note Constants
 * Constants and types for note categorization and management
 */

/**
 * Note category definition
 */
export interface NoteCategory {
  name: string;
  color: string;
}

/**
 * Note categories with their display names and colors
 */
export const CATEGORIES = {
  TASK: {
    name: 'Task',
    color: '#3378FF',
  },
  IDEA: {
    name: 'Idea',
    color: '#63B6FF',
  },
  REMINDER: {
    name: 'Reminder',
    color: '#FD7642',
  },
  WORK: {
    name: 'Work',
    color: '#00B380',
  },
  GOAL: {
    name: 'Goal',
    color: '#7448F7',
  },
  PERSONAL: {
    name: 'Personal',
    color: '#FF8BB7',
  },
  OTHER: {
    name: 'Other',
    color: '#F5C3BD',
  },
} as const;

/**
 * Type for category keys
 */
export type CategoryKey = keyof typeof CATEGORIES;

/**
 * Type for category values
 */
export type CategoryValue = (typeof CATEGORIES)[CategoryKey];

/**
 * Note status enum
 */
export enum NoteStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  ARCHIVED = 'archived',
  DELETED = 'deleted',
}

/**
 * Note priority levels
 */
export enum NotePriority {
  LOW = 0,
  NORMAL = 1,
  HIGH = 2,
  URGENT = 3,
}

/**
 * Note sort options
 */
export enum NoteSortBy {
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  DUE_DATE = 'dueDate',
  PRIORITY = 'priority',
  CATEGORY = 'category',
  TITLE = 'title',
}

/**
 * Note sort order
 */
export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

/**
 * Note visibility
 */
export enum NoteVisibility {
  PRIVATE = 'private',
  SHARED = 'shared',
  PUBLIC = 'public',
}

/**
 * Note attachment types
 */
export enum AttachmentType {
  IMAGE = 'image',
  DOCUMENT = 'document',
  VIDEO = 'video',
  AUDIO = 'audio',
  OTHER = 'other',
}

/**
 * Get category by key
 * @param key - Category key
 * @returns Category object or undefined
 */
export const getCategoryByKey = (key: string): NoteCategory | undefined => {
  return CATEGORIES[key as CategoryKey];
};

/**
 * Get category color by key
 * @param key - Category key
 * @returns Color hex string or default color
 */
export const getCategoryColor = (key: string): string => {
  const category = getCategoryByKey(key);
  return category?.color || CATEGORIES.OTHER.color;
};

/**
 * Get category name by key
 * @param key - Category key
 * @returns Category display name or 'Other'
 */
export const getCategoryName = (key: string): string => {
  const category = getCategoryByKey(key);
  return category?.name || CATEGORIES.OTHER.name;
};

/**
 * Check if a category is completable (can be marked as done)
 */
export const isCompletableCategory = (key: string): boolean => {
  const completableCategories: CategoryKey[] = ['TASK', 'GOAL', 'REMINDER'];
  return completableCategories.includes(key as CategoryKey);
};

/**
 * Get all category keys
 * @returns Array of category keys
 */
export const getCategoryKeys = (): CategoryKey[] => {
  return Object.keys(CATEGORIES) as CategoryKey[];
};

/**
 * Get all categories as an array
 * @returns Array of category objects with keys
 */
export const getCategoriesArray = (): Array<NoteCategory & { key: CategoryKey }> => {
  return getCategoryKeys().map((key) => ({
    key,
    ...CATEGORIES[key],
  }));
};

/**
 * Priority labels
 */
export const PRIORITY_LABELS: Record<NotePriority, string> = {
  [NotePriority.LOW]: 'Low',
  [NotePriority.NORMAL]: 'Normal',
  [NotePriority.HIGH]: 'High',
  [NotePriority.URGENT]: 'Urgent',
};

/**
 * Get priority label
 * @param priority - Note priority
 * @returns Priority label string
 */
export const getPriorityLabel = (priority: NotePriority): string => {
  return PRIORITY_LABELS[priority] || PRIORITY_LABELS[NotePriority.NORMAL];
};

/**
 * Priority colors for UI display
 */
export const PRIORITY_COLORS: Record<NotePriority, string> = {
  [NotePriority.LOW]: '#9E9E9E',
  [NotePriority.NORMAL]: '#2196F3',
  [NotePriority.HIGH]: '#FF9800',
  [NotePriority.URGENT]: '#F44336',
};

/**
 * Get priority color
 * @param priority - Note priority
 * @returns Color hex string
 */
export const getPriorityColor = (priority: NotePriority): string => {
  return PRIORITY_COLORS[priority] || PRIORITY_COLORS[NotePriority.NORMAL];
};

/**
 * Note configuration
 */
export const NOTE_CONFIG = {
  MAX_TITLE_LENGTH: 100,
  MAX_CONTENT_LENGTH: 5000,
  MAX_TAGS: 10,
  MAX_ATTACHMENTS: 10,
  MAX_ATTACHMENT_SIZE: 10 * 1024 * 1024, // 10MB
  AUTO_SAVE_DELAY: 3000, // 3 seconds
  SEARCH_DEBOUNCE_DELAY: 300, // 300ms
} as const;

/**
 * Type for note configuration
 */
export type NoteConfig = typeof NOTE_CONFIG;

/**
 * Note validation messages
 */
export const NOTE_VALIDATION = {
  TITLE_REQUIRED: 'Title is required',
  TITLE_TOO_LONG: `Title must be less than ${NOTE_CONFIG.MAX_TITLE_LENGTH} characters`,
  CONTENT_TOO_LONG: `Content must be less than ${NOTE_CONFIG.MAX_CONTENT_LENGTH} characters`,
  TOO_MANY_TAGS: `Maximum ${NOTE_CONFIG.MAX_TAGS} tags allowed`,
  TOO_MANY_ATTACHMENTS: `Maximum ${NOTE_CONFIG.MAX_ATTACHMENTS} attachments allowed`,
  ATTACHMENT_TOO_LARGE: 'Attachment size exceeds limit',
  INVALID_DUE_DATE: 'Invalid due date',
  DUE_DATE_IN_PAST: 'Due date cannot be in the past',
} as const;

/**
 * Note filter options interface
 */
export interface NoteFilterOptions {
  categories?: CategoryKey[];
  status?: NoteStatus[];
  priority?: NotePriority[];
  visibility?: NoteVisibility[];
  hasAttachments?: boolean;
  hasDueDate?: boolean;
  isOverdue?: boolean;
  searchQuery?: string;
  tags?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}

/**
 * Note sort options interface
 */
export interface NoteSortOptions {
  sortBy: NoteSortBy;
  order: SortOrder;
}

/**
 * Default filter options
 */
export const DEFAULT_FILTER_OPTIONS: NoteFilterOptions = {
  status: [NoteStatus.ACTIVE],
  visibility: [NoteVisibility.PRIVATE, NoteVisibility.SHARED],
};

/**
 * Default sort options
 */
export const DEFAULT_SORT_OPTIONS: NoteSortOptions = {
  sortBy: NoteSortBy.CREATED_AT,
  order: SortOrder.DESC,
};

// Default export for backward compatibility
export default {
  CATEGORIES,
  NoteStatus,
  NotePriority,
  NoteSortBy,
  SortOrder,
  NoteVisibility,
  AttachmentType,
  NOTE_CONFIG,
  NOTE_VALIDATION,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
  getCategoryByKey,
  getCategoryColor,
  getCategoryName,
  isCompletableCategory,
  getCategoryKeys,
  getCategoriesArray,
  getPriorityLabel,
  getPriorityColor,
};

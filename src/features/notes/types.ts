/**
 * Notes Feature Types
 * Types specific to notes feature
 */

import type { Note, NoteCategory, NoteStatistics, AISuggestion } from '@/models/note.model';

// ============================================
// State Types
// ============================================

/**
 * Notes slice state
 */
export interface NotesState {
  notes: Note[];
  selectedNote: Note | null;
  statics: NoteStatistics;
  loading: boolean;
  notesLoading: boolean;
  noteLoading: boolean;
  error: string | null;
}

/**
 * Notes view state
 */
export interface NotesViewState {
  view: 'grid' | 'list' | 'kanban';
  sortBy: 'date' | 'title' | 'category' | 'dueDate';
  sortOrder: 'asc' | 'desc';
  filter: NotesFilterState;
}

/**
 * Notes filter state
 */
export interface NotesFilterState {
  searchQuery: string;
  categories: NoteCategory[];
  isCompleted?: boolean;
  dateRange?: {
    start: Date | string;
    end: Date | string;
  };
  hasImages?: boolean;
  hasDueDate?: boolean;
}

// ============================================
// Form Types
// ============================================

/**
 * Note form data
 */
export interface NoteFormData {
  title: string;
  content: string;
  category: {
    name: NoteCategory;
    color?: string;
  };
  images?: string[];
  completion?: {
    dueDate: Date | string;
    isCompleted?: boolean;
  };
}

/**
 * Note editor form values
 */
export interface NoteEditorFormValues {
  title: string;
  content: string;
  categoryName: NoteCategory;
  images: string[];
  hasDueDate: boolean;
  dueDate: Date | null;
  isCompleted: boolean;
}

/**
 * Quick note input data
 */
export interface QuickNoteData {
  content: string;
  images?: string[];
}

// ============================================
// API Payload Types
// ============================================

/**
 * Get notes request params
 */
export interface GetNotesParams {
  category?: NoteCategory;
  isCompleted?: boolean;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Create note request
 */
export interface CreateNoteRequest {
  title: string;
  content: string;
  images?: string[];
  category: {
    name: NoteCategory;
    color?: string;
  };
  completion?: {
    dueDate: Date | string;
    isCompleted: boolean;
  };
}

/**
 * Create note with AI request
 */
export interface CreateNoteWithAIRequest {
  content: string;
  images?: string[];
}

/**
 * Update note request
 */
export interface UpdateNoteRequest {
  noteId: string;
  noteData: Partial<CreateNoteRequest>;
}

/**
 * Get statistics request params
 */
export interface GetStatisticsParams {
  year: number;
  month: number;
}

/**
 * AI suggestion response
 */
export interface AISuggestionResponse {
  note: Note;
  suggestions: AISuggestion;
  confidence: number;
}

// ============================================
// Component Props Types
// ============================================

// Note: Component-specific props are defined in their respective component files
// NoteCardProps -> pages/CollectionPage/components/NoteCard.tsx
// NoteListProps -> pages/CollectionPage/components/NoteList.tsx
// NoteDetailProps -> pages/CollectionPage/components/NoteDetail.tsx
// NoteAttachmentsProps -> pages/CollectionPage/components/NoteAttachments.tsx

/**
 * Category selector props
 */
export interface CategorySelectorProps {
  value: NoteCategory;
  onChange: (category: NoteCategory) => void;
  disabled?: boolean;
  showColors?: boolean;
  size?: 'small' | 'medium' | 'large';
}

/**
 * Note filters component props
 */
export interface NoteFiltersProps {
  filters: NotesFilterState;
  onFilterChange: (filters: Partial<NotesFilterState>) => void;
  onReset: () => void;
  noteCount?: number;
}

/**
 * Quick note input props
 */
export interface QuickNoteInputProps {
  onSubmit: (data: QuickNoteData) => Promise<void>;
  isLoading?: boolean;
  placeholder?: string;
  showVoiceInput?: boolean;
  showImageUpload?: boolean;
}

// ============================================
// Hook Return Types
// ============================================

/**
 * useNotes hook return type
 */
export interface UseNotesReturn {
  notes: Note[];
  selectedNote: Note | null;
  loading: boolean;
  error: string | null;
  fetchNotes: (params?: GetNotesParams) => Promise<void>;
  createNote: (data: NoteFormData) => Promise<void>;
  updateNote: (noteId: string, data: Partial<NoteFormData>) => Promise<void>;
  deleteNote: (noteId: string) => Promise<void>;
  selectNote: (noteId: string) => void;
  clearSelectedNote: () => void;
}

/**
 * useNoteEditor hook return type
 */
export interface UseNoteEditorReturn {
  formData: NoteEditorFormValues;
  errors: Record<string, string>;
  isDirty: boolean;
  isValid: boolean;
  handleFieldChange: <K extends keyof NoteEditorFormValues>(
    field: K,
    value: NoteEditorFormValues[K],
  ) => void;
  handleSubmit: () => Promise<void>;
  handleReset: () => void;
  handleImageUpload: (url: string) => void;
  handleImageRemove: (index: number) => void;
}

/**
 * useNoteFilters hook return type
 */
export interface UseNoteFiltersReturn {
  filters: NotesFilterState;
  filteredNotes: Note[];
  updateFilter: <K extends keyof NotesFilterState>(key: K, value: NotesFilterState[K]) => void;
  resetFilters: () => void;
  applyFilters: (notes: Note[]) => Note[];
}

/**
 * useAISuggestions hook return type
 */
export interface UseAISuggestionsReturn {
  getSuggestions: (content: string, images?: string[]) => Promise<AISuggestionResponse>;
  isLoading: boolean;
  error: string | null;
  lastSuggestion: AISuggestionResponse | null;
}

// ============================================
// Utility Types
// ============================================

/**
 * Note action types for reducer
 */
export enum NoteActionType {
  FETCH_NOTES_START = 'notes/fetchStart',
  FETCH_NOTES_SUCCESS = 'notes/fetchSuccess',
  FETCH_NOTES_FAILURE = 'notes/fetchFailure',
  CREATE_NOTE_START = 'notes/createStart',
  CREATE_NOTE_SUCCESS = 'notes/createSuccess',
  CREATE_NOTE_FAILURE = 'notes/createFailure',
  UPDATE_NOTE_START = 'notes/updateStart',
  UPDATE_NOTE_SUCCESS = 'notes/updateSuccess',
  UPDATE_NOTE_FAILURE = 'notes/updateFailure',
  DELETE_NOTE_START = 'notes/deleteStart',
  DELETE_NOTE_SUCCESS = 'notes/deleteSuccess',
  DELETE_NOTE_FAILURE = 'notes/deleteFailure',
  SELECT_NOTE = 'notes/selectNote',
  CLEAR_SELECTED_NOTE = 'notes/clearSelectedNote',
  SET_FILTER = 'notes/setFilter',
  CLEAR_FILTERS = 'notes/clearFilters',
}

/**
 * Note sort options
 */
export interface NoteSortOption {
  field: 'createdAt' | 'updatedAt' | 'title' | 'category' | 'dueDate';
  order: 'asc' | 'desc';
  label: string;
}

/**
 * Note statistics for dashboard
 */
export interface NoteDashboardStats {
  total: number;
  byCategory: Record<NoteCategory, number>;
  completed: number;
  pending: number;
  overdue: number;
  todayCreated: number;
  weeklyAverage: number;
}

/**
 * Note export format
 */
export type NoteExportFormat = 'json' | 'csv' | 'markdown' | 'pdf';

/**
 * Note export options
 */
export interface NoteExportOptions {
  format: NoteExportFormat;
  includeImages: boolean;
  includeMetadata: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
  categories?: NoteCategory[];
}

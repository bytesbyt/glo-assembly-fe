/**
 * Redux Type Definitions
 * Types for Redux store, actions, and state management
 */

import type { User, Note, NoteStatistics } from '../models';
import type { Action, ThunkAction, AnyAction, ThunkDispatch } from '@reduxjs/toolkit';
import type { Dispatch } from 'redux';

// ============================================
// Store Types
// ============================================

/**
 * Root state type - derived from store
 * Use this for useSelector hooks
 */
export interface RootState {
  auth: AuthSliceState;
  notes: NotesSliceState;
  toast: ToastSliceState;
}

/**
 * App dispatch type
 * Use this for useDispatch hooks
 * Note: This will be properly typed when store.ts is converted to TypeScript
 * For now, using a basic type that handles thunks
 */
export type AppDispatch = ThunkDispatch<RootState, undefined, AnyAction> & Dispatch<AnyAction>;

/**
 * App thunk type
 * Use this for async actions
 */
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

// ============================================
// Slice State Types
// ============================================

/**
 * Authentication slice state
 */
export interface AuthSliceState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Notes slice state
 */
export interface NotesSliceState {
  notes: Note[];
  selectedNote: Note | null;
  statics: NoteStatistics;
  loading: boolean;
  notesLoading: boolean;
  noteLoading: boolean;
  error: string | null;
}

/**
 * Toast slice state
 */
export interface ToastSliceState {
  items: ToastItem[];
}

export interface ToastItem {
  id: string;
  message: string;
  severity: 'success' | 'error' | 'warning' | 'info';
  duration: number;
}

// ============================================
// Action Types
// ============================================

/**
 * Generic async action states
 */
export interface AsyncActionState {
  pending: boolean;
  fulfilled: boolean;
  rejected: boolean;
}

/**
 * Payload action type
 */
export interface PayloadAction<T = unknown> extends Action {
  payload: T;
}

/**
 * Error action type
 */
export interface ErrorAction extends Action {
  error: {
    message: string;
    code?: string;
    status?: number;
  };
}

/**
 * Redux action status
 */
export enum ActionStatus {
  IDLE = 'idle',
  PENDING = 'pending',
  FULFILLED = 'fulfilled',
  REJECTED = 'rejected',
}

// ============================================
// Thunk API Types
// ============================================

/**
 * Thunk API configuration
 */
export interface ThunkApiConfig {
  state: RootState;
  dispatch: AppDispatch;
  rejectValue: string;
  extra?: unknown;
}

/**
 * Async thunk options
 */
export interface AsyncThunkOptions<T = string> {
  rejectValue: T;
  dispatch: AppDispatch;
  state: RootState;
}

// ============================================
// Action Creator Types
// ============================================

/**
 * Auth action payloads
 */
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface GoogleLoginPayload {
  code: string;
}

/**
 * Note action payloads
 */
export interface GetNotesPayload {
  category?: string;
  isCompleted?: boolean;
}

export interface CreateNotePayload {
  title: string;
  content: string;
  images?: string[];
  category: {
    name: string;
    color?: string;
  };
  completion?: {
    dueDate: Date | string;
    isCompleted: boolean;
  };
}

export interface CreateNoteWithAIPayload {
  content: string;
  images?: string[];
}

export interface UpdateNotePayload {
  noteId: string;
  noteData: Partial<CreateNotePayload>;
}

export interface GetStaticsPayload {
  year: number;
  month: number;
}

/**
 * Toast action payload
 */
export interface ShowToastPayload {
  message: string;
  severity?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

// ============================================
// Selector Types
// ============================================

/**
 * Memoized selector return types
 */
export interface AuthSelectors {
  selectUser: (state: RootState) => User | null;
  selectIsAuthenticated: (state: RootState) => boolean;
  selectAuthLoading: (state: RootState) => boolean;
  selectAuthError: (state: RootState) => string | null;
}

export interface NotesSelectors {
  selectAllNotes: (state: RootState) => Note[];
  selectNoteById: (state: RootState, id: string) => Note | undefined;
  selectSelectedNote: (state: RootState) => Note | null;
  selectNotesByCategory: (state: RootState, category: string) => Note[];
  selectCompletedNotes: (state: RootState) => Note[];
  selectPendingNotes: (state: RootState) => Note[];
  selectNotesLoading: (state: RootState) => boolean;
  selectNotesError: (state: RootState) => string | null;
  selectStatistics: (state: RootState) => NoteStatistics;
}

// ============================================
// Middleware Types
// ============================================

/**
 * Custom middleware type
 */
export type Middleware<S = RootState, D = AppDispatch> = (
  store: MiddlewareAPI<D, S>,
) => (next: D) => (action: AnyAction) => unknown;

/**
 * Middleware API type
 */
export interface MiddlewareAPI<D = AppDispatch, S = RootState> {
  dispatch: D;
  getState: () => S;
}

// ============================================
// Redux Utilities
// ============================================

/**
 * Loading state tracker
 */
export interface LoadingState {
  [key: string]: boolean;
}

/**
 * Error state tracker
 */
export interface ErrorState {
  [key: string]: string | null;
}

/**
 * Cache state
 */
export interface CacheState<T> {
  data: T | null;
  timestamp: number;
  isStale: boolean;
}

/**
 * Optimistic update
 */
export interface OptimisticUpdate<T> {
  id: string;
  type: 'create' | 'update' | 'delete';
  data: T;
  timestamp: number;
  confirmed: boolean;
}

// ============================================
// Redux Patterns
// ============================================

/**
 * Normalized state shape
 */
export interface NormalizedState<T> {
  byId: Record<string, T>;
  allIds: string[];
  selectedId: string | null;
}

/**
 * Entity adapter state
 */
export interface EntityState<T> {
  ids: string[];
  entities: Record<string, T>;
}

/**
 * Pagination state
 */
export interface PaginationState {
  currentPage: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
  isLoading: boolean;
}

/**
 * Filter state
 */
export interface FilterState {
  query: string;
  category: string | null;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
}

// ============================================
// Type Guards
// ============================================

export const isPayloadAction = <T>(action: AnyAction): action is PayloadAction<T> => {
  return 'payload' in action;
};

export const isErrorAction = (action: AnyAction): action is ErrorAction => {
  return 'error' in action;
};

export const isPendingAction = (action: AnyAction): boolean => {
  return action.type.endsWith('/pending');
};

export const isFulfilledAction = (action: AnyAction): boolean => {
  return action.type.endsWith('/fulfilled');
};

export const isRejectedAction = (action: AnyAction): boolean => {
  return action.type.endsWith('/rejected');
};

// ============================================
// Redux Hooks Types
// ============================================

/**
 * Typed useSelector hook
 */
export type TypedUseSelectorHook<TState = RootState> = <TSelected = unknown>(
  selector: (state: TState) => TSelected,
  equalityFn?: (left: TSelected, right: TSelected) => boolean,
) => TSelected;

/**
 * Typed useDispatch hook
 */
export type TypedUseDispatchHook<TDispatch = AppDispatch> = () => TDispatch;

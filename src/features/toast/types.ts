/**
 * Toast Feature Types
 * Types specific to toast/notification feature
 */

import type { ToastSeverity, ToastMessage } from '@/models/common.model';

// Re-export ToastSeverity from common model for external use
export type { ToastSeverity } from '@/models/common.model';

// ============================================
// Core Types
// ============================================

/**
 * Toast position on screen
 */
export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

/**
 * Toast transition animation
 */
export type ToastTransition = 'slide' | 'fade' | 'grow' | 'zoom';

/**
 * Single toast item - extends base ToastMessage
 */
export interface ToastItem extends Omit<ToastMessage, 'action'> {
  id: string;
  message: string;
  severity: ToastSeverity;
  duration: number;
  timestamp?: number;
  action?: ToastAction;
  icon?: React.ReactNode;
  persist?: boolean;
}

/**
 * Alias for ToastItem for backward compatibility
 */
export type Toast = ToastItem;

/**
 * Toast action button
 */
export interface ToastAction {
  label: string;
  onClick: () => void;
}

// ============================================
// State Types
// ============================================

/**
 * Toast slice state
 */
export interface ToastState {
  items: ToastItem[];
}

/**
 * Toast queue for managing multiple toasts
 */
export interface ToastQueue {
  active: ToastItem[];
  pending: ToastItem[];
}

// ============================================
// Configuration Types
// ============================================

/**
 * Toast configuration
 */
export interface ToastConfig {
  position?: ToastPosition;
  maxToasts?: number;
  defaultDuration?: number;
  transition?: ToastTransition;
  closeOnClick?: boolean;
  pauseOnHover?: boolean;
  draggable?: boolean;
  autoClose?: boolean;
  hideProgressBar?: boolean;
  newestOnTop?: boolean;
  rtl?: boolean;
}

/**
 * Toast theme configuration
 */
export interface ToastTheme {
  success: {
    background: string;
    color: string;
    iconColor: string;
  };
  error: {
    background: string;
    color: string;
    iconColor: string;
  };
  warning: {
    background: string;
    color: string;
    iconColor: string;
  };
  info: {
    background: string;
    color: string;
    iconColor: string;
  };
}

// ============================================
// Component Props Types
// ============================================

/**
 * Toast container component props
 */
export interface ToastContainerProps {
  position?: ToastPosition;
  maxToasts?: number;
  transition?: ToastTransition;
  className?: string;
  style?: React.CSSProperties;
  theme?: 'light' | 'dark' | 'colored';
}

/**
 * Individual toast component props
 */
export interface ToastComponentProps {
  toast: ToastItem;
  onClose: (id: string) => void;
  position: ToastPosition;
  transition?: ToastTransition;
  isExiting?: boolean;
}

/**
 * Toast message component props
 */
export interface ToastMessageProps {
  children: React.ReactNode;
  items: ToastItem[];
}

/**
 * Toast progress bar props
 */
export interface ToastProgressBarProps {
  duration: number;
  onComplete: () => void;
  pause?: boolean;
  severity: ToastSeverity;
}

// ============================================
// Hook Types
// ============================================

/**
 * useToast hook return type
 */
export interface UseToastReturn {
  showToast: (options: ShowToastOptions) => string;
  hideToast: (id: string) => void;
  clearAllToasts: () => void;
  success: (message: string, options?: Partial<ShowToastOptions>) => string;
  error: (message: string, options?: Partial<ShowToastOptions>) => string;
  warning: (message: string, options?: Partial<ShowToastOptions>) => string;
  info: (message: string, options?: Partial<ShowToastOptions>) => string;
  promise: <T>(promise: Promise<T>, messages: PromiseToastMessages) => Promise<T>;
}

/**
 * Show toast options
 */
export interface ShowToastOptions {
  message: string;
  severity?: ToastSeverity;
  duration?: number;
  action?: ToastAction;
  icon?: React.ReactNode;
  persist?: boolean;
  id?: string;
}

/**
 * Promise toast messages
 */
export interface PromiseToastMessages<TResult = unknown, TError = Error> {
  pending: string;
  success: string | ((result: TResult) => string);
  error: string | ((error: TError) => string);
}

// ============================================
// Action Types
// ============================================

/**
 * Toast action payloads
 */
export interface AddToastPayload {
  id?: string;
  message: string;
  severity?: ToastSeverity;
  duration?: number;
  action?: ToastAction;
  icon?: React.ReactNode;
  persist?: boolean;
}

export interface RemoveToastPayload {
  id: string;
}

export interface UpdateToastPayload {
  id: string;
  updates: Partial<ToastItem>;
}

/**
 * Toast action types for reducer
 */
export enum ToastActionType {
  ADD_TOAST = 'toast/add',
  REMOVE_TOAST = 'toast/remove',
  UPDATE_TOAST = 'toast/update',
  CLEAR_ALL = 'toast/clearAll',
  SET_CONFIG = 'toast/setConfig',
}

// ============================================
// Utility Types
// ============================================

/**
 * Toast notification event
 */
export interface ToastEvent {
  type: 'show' | 'hide' | 'click' | 'action';
  toast: ToastItem;
  timestamp: number;
}

/**
 * Toast metrics for analytics
 */
export interface ToastMetrics {
  shown: number;
  clicked: number;
  dismissed: number;
  actionClicked: number;
  avgDisplayTime: number;
  bySeverity: Record<ToastSeverity, number>;
}

/**
 * Toast manager interface
 */
export interface ToastManager {
  show: (options: ShowToastOptions) => string;
  hide: (id: string) => void;
  hideAll: () => void;
  update: (id: string, updates: Partial<ToastItem>) => void;
  isActive: (id: string) => boolean;
  getActive: () => ToastItem[];
}

// ============================================
// Constants
// ============================================

/**
 * Default toast configuration
 */
export const DEFAULT_TOAST_CONFIG: ToastConfig = {
  position: 'bottom-right',
  maxToasts: 5,
  defaultDuration: 3000,
  transition: 'slide',
  closeOnClick: true,
  pauseOnHover: true,
  draggable: false,
  autoClose: true,
  hideProgressBar: false,
  newestOnTop: false,
  rtl: false,
};

/**
 * Toast duration presets
 */
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000,
  PERSISTENT: 0,
} as const;

/**
 * Toast icons by severity
 */
export const TOAST_ICONS = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
} as const;

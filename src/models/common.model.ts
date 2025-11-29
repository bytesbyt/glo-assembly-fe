/**
 * Common Domain Model
 * Defines shared types and utilities used across the application
 */

// Common status types
export enum Status {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

// Toast notification severity levels
export type ToastSeverity = 'success' | 'error' | 'warning' | 'info';

// Toast message interface
export interface ToastMessage {
  id: string;
  message: string;
  severity: ToastSeverity;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Theme modes
export type ThemeMode = 'light' | 'dark' | 'system';

// Language codes
export type LanguageCode = 'ko' | 'en' | 'ja' | 'zh';

// Date formats
export enum DateFormat {
  SHORT = 'short', // 12/31/2023
  MEDIUM = 'medium', // Dec 31, 2023
  LONG = 'long', // December 31, 2023
  FULL = 'full', // Sunday, December 31, 2023
  ISO = 'iso', // 2023-12-31
  RELATIVE = 'relative', // 2 days ago
}

// Time formats
export enum TimeFormat {
  SHORT = 'short', // 3:30 PM
  MEDIUM = 'medium', // 3:30:45 PM
  LONG = 'long', // 3:30:45 PM PST
  FULL = 'full', // 3:30:45 PM Pacific Standard Time
  TWENTY_FOUR = '24h', // 15:30
}

// File types
export interface FileInfo {
  name: string;
  size: number;
  type: string;
  lastModified: Date;
  url?: string;
}

// Image dimensions
export interface ImageDimensions {
  width: number;
  height: number;
  aspectRatio?: number;
}

// Coordinate point
export interface Point {
  x: number;
  y: number;
}

// Rectangle/Bounding box
export interface Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

// Color representation
export interface Color {
  hex: string;
  rgb?: {
    r: number;
    g: number;
    b: number;
  };
  hsl?: {
    h: number;
    s: number;
    l: number;
  };
  alpha?: number;
}

// Key-value pair
export interface KeyValue<T = string> {
  key: string;
  value: T;
  label?: string;
}

// Option for select/dropdown
export interface SelectOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
  icon?: string;
  description?: string;
}

// Tree node structure
export interface TreeNode<T = unknown> {
  id: string;
  label: string;
  data?: T;
  children?: TreeNode<T>[];
  expanded?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

// Validation rule
export interface ValidationRule {
  type: 'required' | 'min' | 'max' | 'pattern' | 'custom';
  value?: unknown;
  message: string;
  validator?: (value: unknown) => boolean;
}

// Form field state
export interface FormField<T = string> {
  value: T;
  error?: string;
  touched?: boolean;
  dirty?: boolean;
  validating?: boolean;
  rules?: ValidationRule[];
}

// Modal/Dialog props
export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  disableBackdropClick?: boolean;
  disableEscapeKeyDown?: boolean;
}

// Confirmation dialog options
export interface ConfirmationOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'info' | 'warning' | 'error' | 'success';
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
}

// Nullable type helper
export type Nullable<T> = T | null;

// Optional type helper
export type Optional<T> = T | undefined;

// DeepPartial type helper
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Omit multiple keys
export type OmitMultiple<T, K extends keyof T> = Omit<T, K>;

// Pick multiple keys and make optional
export type PickPartial<T, K extends keyof T> = Partial<Pick<T, K>>;

// Make specific keys required
export type RequireKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Type guard helpers
export const isDefined = <T>(value: T | undefined | null): value is T => {
  return value !== undefined && value !== null;
};

export const isString = (value: unknown): value is string => {
  return typeof value === 'string';
};

export const isNumber = (value: unknown): value is number => {
  return typeof value === 'number' && !isNaN(value);
};

export const isBoolean = (value: unknown): value is boolean => {
  return typeof value === 'boolean';
};

export const isArray = <T>(value: unknown): value is T[] => {
  return Array.isArray(value);
};

export const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

export const isEmpty = (value: unknown): boolean => {
  if (!isDefined(value)) return true;
  if (isString(value)) return value.trim().length === 0;
  if (isArray(value)) return value.length === 0;
  if (isObject(value)) return Object.keys(value).length === 0;
  return false;
};

// Utility functions
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), wait);
  };
};

export const throttle = <T extends (...args: unknown[]) => void>(
  func: T,
  limit: number,
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${Math.round((bytes / Math.pow(k, i)) * 100) / 100} ${sizes[i]}`;
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Common constants
export const COMMON_CONSTANTS = {
  DEBOUNCE_DELAY: 300,
  THROTTLE_DELAY: 100,
  ANIMATION_DURATION: 300,
  TRANSITION_DURATION: 200,
  MAX_MOBILE_WIDTH: 768,
  MAX_TABLET_WIDTH: 1024,
  Z_INDEX: {
    DROPDOWN: 1000,
    MODAL: 1100,
    POPOVER: 1200,
    TOOLTIP: 1300,
    TOAST: 1400,
  },
} as const;

/**
 * Toast Slice
 * Redux slice for managing toast notifications
 */

import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';

import type { AppDispatch } from '@/features/store';

import type { Toast, ToastSeverity, ToastState } from './types';

/**
 * Toast addition payload
 */
interface AddToastPayload {
  id: string;
  message: string;
  severity: ToastSeverity;
  duration: number;
}

/**
 * Show toast options
 */
interface ShowToastOptions {
  message: string;
  severity?: ToastSeverity;
  duration?: number;
}

/**
 * Default toast duration in milliseconds
 */
const DEFAULT_DURATION = 3000;

/**
 * Maximum number of toasts to display
 */
const MAX_TOASTS = 4;

/**
 * Initial state for toast slice
 */
const initialState: ToastState = {
  items: [],
};

/**
 * Toast slice
 */
const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    /**
     * Add a toast notification
     */
    add: (state, action: PayloadAction<AddToastPayload>) => {
      const { id, message, severity = 'info', duration = DEFAULT_DURATION } = action.payload;

      // Add new toast
      state.items.push({
        id,
        message,
        severity,
        duration,
      });

      // Remove oldest toast if exceeding max count
      if (state.items.length > MAX_TOASTS) {
        state.items.shift();
      }
    },

    /**
     * Remove a toast notification by ID
     */
    remove: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((toast) => toast.id !== action.payload);
    },

    /**
     * Clear all toasts
     */
    clearAll: (state) => {
      state.items = [];
    },

    /**
     * Update a toast message
     */
    update: (state, action: PayloadAction<{ id: string; message: string }>) => {
      const toast = state.items.find((t) => t.id === action.payload.id);
      if (toast) {
        toast.message = action.payload.message;
      }
    },
  },
});

// Export actions with renamed exports for backward compatibility
export const {
  add: toastAdded,
  remove: toastRemoved,
  clearAll: toastsClearedAll,
  update: toastUpdated,
} = toastSlice.actions;

// Export reducer
export default toastSlice.reducer;

/**
 * Thunk action creator for showing a toast with auto-dismiss
 *
 * @param options - Toast options
 * @returns Thunk function that returns the toast ID
 *
 * @example
 * ```ts
 * dispatch(showToast({
 *   message: 'Operation successful',
 *   severity: 'success'
 * }));
 * ```
 */
export const showToast = ({
  message,
  severity = 'info',
  duration = DEFAULT_DURATION,
}: ShowToastOptions) => {
  return (dispatch: AppDispatch): string => {
    const id = nanoid();

    // Add the toast
    dispatch(
      toastAdded({
        id,
        message: String(message),
        severity,
        duration,
      }),
    );

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        dispatch(toastRemoved(id));
      }, duration);
    }

    return id;
  };
};

/**
 * Helper function to show success toast
 */
export const showSuccessToast = (message: string, duration?: number) => {
  return showToast({ message, severity: 'success', duration });
};

/**
 * Helper function to show error toast
 */
export const showErrorToast = (message: string, duration?: number) => {
  return showToast({ message, severity: 'error', duration });
};

/**
 * Helper function to show warning toast
 */
export const showWarningToast = (message: string, duration?: number) => {
  return showToast({ message, severity: 'warning', duration });
};

/**
 * Helper function to show info toast
 */
export const showInfoToast = (message: string, duration?: number) => {
  return showToast({ message, severity: 'info', duration });
};

/**
 * Thunk action creator for showing a persistent toast
 * (Does not auto-dismiss)
 */
export const showPersistentToast = ({
  message,
  severity = 'info',
}: Omit<ShowToastOptions, 'duration'>) => {
  return (dispatch: AppDispatch): string => {
    const id = nanoid();

    // Add the toast with duration 0 (no auto-dismiss)
    dispatch(
      toastAdded({
        id,
        message: String(message),
        severity,
        duration: 0,
      }),
    );

    return id;
  };
};

/**
 * Thunk action creator for updating an existing toast
 */
export const updateToastMessage = (id: string, message: string) => {
  return (dispatch: AppDispatch): void => {
    dispatch(toastUpdated({ id, message }));
  };
};

// Selectors
export const selectToasts = (state: { toast: ToastState }) => state.toast.items;
export const selectToastCount = (state: { toast: ToastState }) => state.toast.items.length;
export const selectHasToasts = (state: { toast: ToastState }) => state.toast.items.length > 0;
export const selectToastById = (id: string) => (state: { toast: ToastState }) =>
  state.toast.items.find((toast) => toast.id === id);

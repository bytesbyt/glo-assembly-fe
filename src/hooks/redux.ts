/**
 * Typed Redux Hooks
 * Pre-typed versions of useDispatch and useSelector for better TypeScript support
 */

import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';

import type { RootState, AppDispatch } from '@/types/redux.types';

/**
 * Typed version of useDispatch
 * Returns a dispatch function that knows about thunks
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Typed version of useSelector
 * Automatically knows the shape of the RootState
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/**
 * Hook to get the current auth state
 */
export const useAuthState = () => useAppSelector((state) => state.auth);

/**
 * Hook to get the current notes state
 */
export const useNotesState = () => useAppSelector((state) => state.notes);

/**
 * Hook to get the current toast state
 */
export const useToastState = () => useAppSelector((state) => state.toast);

/**
 * Auth Feature Types
 * Types specific to authentication feature
 */

import { type AuthState } from '@/models/auth.model';
import type { User } from '@/models/user.model';

// Re-export for external use
export type { AuthState, AuthResponse, RegisterResponse } from '@/models/auth.model';

// ============================================
// State Types
// ============================================

/**
 * Auth slice state - extends base AuthState from models
 */
export interface AuthSliceState extends AuthState {
  isLoading: boolean;
}

// ============================================
// Form Types
// ============================================

/**
 * Login form data
 */
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * Registration form data
 */
export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

/**
 * Form validation errors
 */
export interface AuthFormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  name?: string;
  general?: string;
}

// ============================================
// API Payload Types
// ============================================

/**
 * Login request payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Register request payload
 */
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

/**
 * Google OAuth request payload
 */
export interface GoogleAuthRequest {
  code: string;
}

/**
 * Hydrate response from API
 */
export interface HydrateResponse {
  message: string;
  user: User | null;
}

// ============================================
// Component Props Types
// ============================================

/**
 * Login form component props
 */
export interface LoginFormProps {
  onSubmit: (data: LoginFormData) => Promise<void>;
  onGoogleLogin?: () => void;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * Register form component props
 */
export interface RegisterFormProps {
  onSubmit: (data: RegisterFormData) => Promise<void>;
  onGoogleSignup?: () => void;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * Auth page layout props
 */
export interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

/**
 * Social auth button props
 */
export interface SocialAuthButtonProps {
  provider: 'google' | 'facebook' | 'github';
  onClick: () => void;
  disabled?: boolean;
  text?: string;
}

// ============================================
// Hook Return Types
// ============================================

/**
 * useAuth hook return type
 */
export interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginFormData) => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

/**
 * useGoogleAuth hook return type
 */
export interface UseGoogleAuthReturn {
  login: () => void;
  isLoading: boolean;
  error: string | null;
}

// ============================================
// Validation Types
// ============================================

/**
 * Auth field validation rules
 */
export interface AuthValidationRules {
  email: {
    required: string;
    pattern: RegExp;
    message: string;
  };
  password: {
    required: string;
    minLength: number;
    pattern?: RegExp;
    message: string;
  };
  name: {
    required: string;
    minLength: number;
    maxLength: number;
    pattern?: RegExp;
  };
}

// ============================================
// Utility Types
// ============================================

/**
 * Auth action types for reducer
 */
export enum AuthActionType {
  LOGIN_START = 'auth/loginStart',
  LOGIN_SUCCESS = 'auth/loginSuccess',
  LOGIN_FAILURE = 'auth/loginFailure',
  REGISTER_START = 'auth/registerStart',
  REGISTER_SUCCESS = 'auth/registerSuccess',
  REGISTER_FAILURE = 'auth/registerFailure',
  LOGOUT = 'auth/logout',
  CLEAR_ERROR = 'auth/clearError',
  HYDRATE_START = 'auth/hydrateStart',
  HYDRATE_SUCCESS = 'auth/hydrateSuccess',
  HYDRATE_FAILURE = 'auth/hydrateFailure',
}

/**
 * Auth context type
 */
export interface AuthContextType {
  state: AuthState;
  actions: {
    login: (data: LoginFormData) => Promise<void>;
    register: (data: RegisterFormData) => Promise<void>;
    logout: () => void;
    clearError: () => void;
  };
}

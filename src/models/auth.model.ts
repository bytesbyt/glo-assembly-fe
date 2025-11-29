/**
 * Authentication Domain Model
 * Defines all authentication-related types and interfaces
 */

import type { User } from './user.model';

// Authentication state
export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

// Authentication response from backend
export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

// Registration response
export interface RegisterResponse {
  message: string;
  user: User;
}

// Token payload (JWT decode)
export interface TokenPayload {
  _id: string;
  email?: string;
  name?: string;
  iat: number;
  exp: number;
}

// Session information
export interface Session {
  token: string;
  user: User;
  expiresAt: Date;
  isValid: boolean;
}

// OAuth providers
export enum AuthProvider {
  LOCAL = 'local',
  GOOGLE = 'google',
  GITHUB = 'github', // For future expansion
  FACEBOOK = 'facebook', // For future expansion
}

// OAuth response
export interface OAuthResponse {
  provider: AuthProvider;
  code: string;
  state?: string;
}

// Password reset DTOs
export interface RequestPasswordResetDTO {
  email: string;
}

export interface ResetPasswordDTO {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

// Change password DTO (for logged-in users)
export interface ChangePasswordDTO {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// Authentication errors
export enum AuthErrorCode {
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  USER_ALREADY_EXISTS = 'USER_ALREADY_EXISTS',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  UNAUTHORIZED = 'UNAUTHORIZED',
  OAUTH_ERROR = 'OAUTH_ERROR',
  NETWORK_ERROR = 'NETWORK_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
}

// Auth error interface
export interface AuthError {
  code: AuthErrorCode;
  message: string;
  field?: string; // For field-specific validation errors
  details?: Record<string, unknown>;
}

// Permission levels
export interface Permission {
  resource: string;
  actions: string[];
}

// Role-based permissions
export interface RolePermissions {
  role: string;
  permissions: Permission[];
}

// Type guards
export const hasValidToken = (token: string | null): token is string => {
  return token !== null && token.length > 0;
};

export const isTokenExpired = (payload: TokenPayload): boolean => {
  const currentTime = Date.now() / 1000;
  return payload.exp < currentTime;
};

export const isSessionValid = (session: Session | null): session is Session => {
  if (!session) return false;
  return session.isValid && new Date(session.expiresAt) > new Date();
};

// Helper functions
export const parseJwt = (token: string): TokenPayload | null => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join(''),
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

export const getTokenExpirationDate = (token: string): Date | null => {
  const payload = parseJwt(token);
  if (!payload) return null;
  return new Date(payload.exp * 1000);
};

export const getTokenRemainingTime = (token: string): number => {
  const expirationDate = getTokenExpirationDate(token);
  if (!expirationDate) return 0;
  return Math.max(0, expirationDate.getTime() - Date.now());
};

// Error message mapping
export const getAuthErrorMessage = (code: AuthErrorCode): string => {
  const messages: Record<AuthErrorCode, string> = {
    [AuthErrorCode.INVALID_CREDENTIALS]: '이메일 또는 비밀번호가 올바르지 않습니다.',
    [AuthErrorCode.USER_NOT_FOUND]: '사용자를 찾을 수 없습니다.',
    [AuthErrorCode.USER_ALREADY_EXISTS]: '이미 존재하는 이메일입니다.',
    [AuthErrorCode.TOKEN_EXPIRED]: '세션이 만료되었습니다. 다시 로그인해 주세요.',
    [AuthErrorCode.TOKEN_INVALID]: '유효하지 않은 세션입니다.',
    [AuthErrorCode.UNAUTHORIZED]: '권한이 없습니다.',
    [AuthErrorCode.OAUTH_ERROR]: '소셜 로그인 중 오류가 발생했습니다.',
    [AuthErrorCode.NETWORK_ERROR]: '네트워크 연결을 확인해 주세요.',
    [AuthErrorCode.VALIDATION_ERROR]: '입력 정보를 확인해 주세요.',
    [AuthErrorCode.SERVER_ERROR]: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
  };
  return messages[code] || '알 수 없는 오류가 발생했습니다.';
};

// Authentication constants
export const AUTH_CONSTANTS = {
  TOKEN_KEY: 'token',
  USER_KEY: 'user',
  REFRESH_TOKEN_KEY: 'refreshToken',
  TOKEN_HEADER: 'Authorization',
  TOKEN_PREFIX: 'Bearer',
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 128,
  PASSWORD_REGEX: /^(?=.*[A-Za-z])(?=.*\d).{6,}$/,
  SESSION_CHECK_INTERVAL: 60000, // 1 minute
  TOKEN_REFRESH_THRESHOLD: 300000, // 5 minutes before expiry
} as const;

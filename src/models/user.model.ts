/**
 * User Domain Model
 * Defines all user-related types, interfaces, and constants
 */

// User role enumeration
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

// Main User interface
export interface User {
  _id: string;
  email: string;
  name: string;
  level: UserRole;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

// User profile with extended information
export interface UserProfile extends User {
  bio?: string;
  avatar?: string;
  preferences?: UserPreferences;
}

// User preferences
export interface UserPreferences {
  theme: 'light' | 'dark';
  language: string;
  notifications: boolean;
  emailNotifications?: boolean;
}

// Authentication user (returned from login)
export interface AuthUser {
  user: User;
  token: string;
  expiresAt?: string;
}

// User registration DTO
export interface RegisterUserDTO {
  name: string;
  email: string;
  password: string;
}

// User login DTO
export interface LoginUserDTO {
  email: string;
  password: string;
}

// Google OAuth DTO
export interface GoogleAuthDTO {
  code: string;
}

// User update DTO
export interface UpdateUserDTO {
  name?: string;
  email?: string;
  bio?: string;
  avatar?: string;
  preferences?: Partial<UserPreferences>;
}

// Type guards
export const isAdmin = (user: User): boolean => {
  return user.level === UserRole.ADMIN;
};

export const isAuthenticated = (user: User | null): user is User => {
  return user?._id !== undefined;
};

// User display helpers
export const getUserDisplayName = (user: User): string => {
  return user.name || user.email.split('@')[0];
};

export const getUserInitials = (user: User): string => {
  if (user.name) {
    return user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
  return user.email.slice(0, 2).toUpperCase();
};

// Constants
export const USER_CONSTANTS = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_NAME_LENGTH: 100,
  MAX_BIO_LENGTH: 500,
  DEFAULT_AVATAR: '/assets/default-avatar.png',
  SESSION_DURATION: 24 * 60 * 60 * 1000, // 24 hours in ms
} as const;

// Validation patterns
export const USER_VALIDATION = {
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  NAME_PATTERN: /^[a-zA-Z가-힣\s]{2,100}$/,
  PASSWORD_PATTERN: /^(?=.*[A-Za-z])(?=.*\d).{6,}$/, // At least one letter, one number, min 6 chars
} as const;

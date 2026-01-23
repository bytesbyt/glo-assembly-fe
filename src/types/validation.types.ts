/**
 * Validation Types
 * Type definitions for form validation and input validation
 */

import type { LoginFormData, RegisterFormData } from '@/features/auth/types';

// Re-export form data types for convenience
export type { LoginFormData, RegisterFormData } from '@/features/auth/types';

// ============================================
// Form Data Types
// ============================================

// Note: LoginFormData and RegisterFormData are defined in @/features/auth/types
// as they are feature-specific types

/**
 * Profile update form data
 */
export interface ProfileFormData {
  name?: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

/**
 * Password reset form data
 */
export interface PasswordResetFormData {
  email: string;
}

/**
 * New password form data
 */
export interface NewPasswordFormData {
  password: string;
  confirmPassword: string;
  token?: string;
}

// ============================================
// Validation Error Types
// ============================================

/**
 * Registration validation errors
 */
export interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  form?: string;
}

/**
 * Login validation errors
 */
export interface LoginErrors {
  email?: string;
  password?: string;
  form?: string;
}

/**
 * Profile validation errors
 */
export interface ProfileErrors {
  name?: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
  form?: string;
}

/**
 * Generic validation errors
 */
export type ValidationErrors =
  | RegisterErrors
  | LoginErrors
  | ProfileErrors
  | Record<string, string | undefined>;

// ============================================
// Validation Types
// ============================================

/**
 * Field validation result
 */
export interface FieldValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Form validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationErrors;
}

/**
 * Validation rule
 */
export interface ValidationRule<T = any> {
  validate: (value: T) => boolean;
  message: string;
}

/**
 * Field validation rules
 */
export interface FieldRules<T = any> {
  required?: boolean;
  rules?: ValidationRule<T>[];
}

// ============================================
// Validator Parameters
// ============================================

/**
 * Register validator parameters
 */
export interface RegisterValidatorParams extends RegisterFormData {
  setErrors: (errors: RegisterErrors) => void;
}

/**
 * Login validator parameters
 */
export interface LoginValidatorParams extends LoginFormData {
  setErrors: (errors: LoginErrors) => void;
}

/**
 * Profile validator parameters
 */
export interface ProfileValidatorParams extends ProfileFormData {
  setErrors: (errors: ProfileErrors) => void;
  requireCurrentPassword?: boolean;
}

// ============================================
// Password Types
// ============================================

/**
 * Password requirements configuration
 */
export interface PasswordRequirements {
  minLength: number;
  maxLength: number;
  requireLetter: boolean;
  requireNumber: boolean;
  requireSpecialChar: boolean;
  requireUppercase?: boolean;
  requireLowercase?: boolean;
  excludeSpaces?: boolean;
  customPattern?: RegExp;
  customMessage?: string;
}

/**
 * Password strength levels
 */
export enum PasswordStrength {
  VERY_WEAK = 0,
  WEAK = 1,
  FAIR = 2,
  STRONG = 3,
  VERY_STRONG = 4,
}

/**
 * Password validation result
 */
export interface PasswordValidationResult extends FieldValidationResult {
  strength?: PasswordStrength;
  strengthLabel?: string;
  suggestions?: string[];
}

// ============================================
// Input Validation Types
// ============================================

/**
 * Email validation options
 */
export interface EmailValidationOptions {
  allowSubdomains?: boolean;
  allowSpecialCharacters?: boolean;
  maxLength?: number;
  domainWhitelist?: string[];
  domainBlacklist?: string[];
}

/**
 * Name validation options
 */
export interface NameValidationOptions {
  minLength?: number;
  maxLength?: number;
  allowNumbers?: boolean;
  allowSpecialCharacters?: boolean;
  allowSpaces?: boolean;
}

/**
 * Phone validation options
 */
export interface PhoneValidationOptions {
  country?: string;
  format?: 'international' | 'national';
  strict?: boolean;
}

// ============================================
// Validation Constants
// ============================================

/**
 * Default validation constraints
 */
export interface ValidationConstraints {
  NAME_MIN_LENGTH: number;
  NAME_MAX_LENGTH: number;
  EMAIL_MAX_LENGTH: number;
  PASSWORD_MIN_LENGTH: number;
  PASSWORD_MAX_LENGTH: number;
  USERNAME_MIN_LENGTH: number;
  USERNAME_MAX_LENGTH: number;
}

/**
 * Validation patterns
 */
export interface ValidationPatterns {
  EMAIL: RegExp;
  PASSWORD: RegExp;
  PHONE: RegExp;
  URL: RegExp;
  USERNAME: RegExp;
  ALPHANUMERIC: RegExp;
  NUMERIC: RegExp;
}

/**
 * Validation error message templates
 */
export interface ValidationMessages {
  // Required messages
  REQUIRED: string;

  // Name messages
  NAME_REQUIRED: string;
  NAME_TOO_SHORT: string;
  NAME_TOO_LONG: string;
  NAME_INVALID: string;

  // Email messages
  EMAIL_REQUIRED: string;
  EMAIL_INVALID: string;
  EMAIL_TOO_LONG: string;
  EMAIL_ALREADY_EXISTS?: string;

  // Password messages
  PASSWORD_REQUIRED: string;
  PASSWORD_TOO_SHORT: string;
  PASSWORD_TOO_LONG: string;
  PASSWORD_INVALID: string;
  PASSWORD_MISMATCH: string;
  PASSWORD_WEAK: string;

  // Confirmation messages
  CONFIRM_PASSWORD_REQUIRED: string;

  // Generic messages
  INVALID_FORMAT: string;
  FIELD_TOO_SHORT: string;
  FIELD_TOO_LONG: string;
}

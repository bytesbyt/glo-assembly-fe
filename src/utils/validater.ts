/**
 * Validation Utilities
 * Form validation functions for authentication and user input
 */

// Types
import {
  PasswordStrength,
  type RegisterErrors,
  type LoginErrors,
  type ValidationErrors,
  type RegisterValidatorParams,
  type LoginValidatorParams,
  type PasswordRequirements,
  type FieldValidationResult,
  type ValidationConstraints,
  type ValidationMessages,
} from '@/types/validation.types';

// Re-export types for backward compatibility
export type {
  RegisterFormData,
  LoginFormData,
  RegisterErrors,
  LoginErrors,
  ValidationErrors,
  RegisterValidatorParams,
  LoginValidatorParams,
  PasswordRequirements,
} from '@/types/validation.types';

// ============================================
// Constants
// ============================================

/**
 * Email validation regex
 * Validates standard email format
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Password validation regex
 * Requirements:
 * - At least one letter (A-Z or a-z)
 * - At least one digit (0-9)
 * - Length between 8-20 characters
 * - Special characters are not allowed
 */
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,20}$/;

/**
 * Default password requirements
 */
export const DEFAULT_PASSWORD_REQUIREMENTS: PasswordRequirements = {
  minLength: 8,
  maxLength: 20,
  requireLetter: true,
  requireNumber: true,
  requireSpecialChar: false,
  requireUppercase: false,
  requireLowercase: false,
  excludeSpaces: true,
};

/**
 * Validation constraints
 */
export const VALIDATION_CONSTRAINTS: ValidationConstraints = {
  NAME_MIN_LENGTH: 1,
  NAME_MAX_LENGTH: 50,
  EMAIL_MAX_LENGTH: 255,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 20,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 30,
};

/**
 * Validation error messages
 */
export const ERROR_MESSAGES: ValidationMessages = {
  // Required
  REQUIRED: '이 필드는 필수입니다.',

  // Name errors
  NAME_REQUIRED: '이름을 입력해주세요.',
  NAME_TOO_SHORT: `이름은 최소 ${VALIDATION_CONSTRAINTS.NAME_MIN_LENGTH}자 이상이어야 합니다.`,
  NAME_TOO_LONG: `이름은 ${VALIDATION_CONSTRAINTS.NAME_MAX_LENGTH}자 이하로 입력해주세요.`,
  NAME_INVALID: '올바른 이름 형식이 아닙니다.',

  // Email errors
  EMAIL_REQUIRED: '이메일을 입력해주세요.',
  EMAIL_INVALID: '올바른 이메일 형식이 아닙니다.',
  EMAIL_TOO_LONG: `이메일은 ${VALIDATION_CONSTRAINTS.EMAIL_MAX_LENGTH}자 이하로 입력해주세요.`,

  // Password errors
  PASSWORD_REQUIRED: '비밀번호를 입력해주세요.',
  PASSWORD_TOO_SHORT: `비밀번호는 최소 ${VALIDATION_CONSTRAINTS.PASSWORD_MIN_LENGTH}자 이상이어야 합니다.`,
  PASSWORD_TOO_LONG: `비밀번호는 ${VALIDATION_CONSTRAINTS.PASSWORD_MAX_LENGTH}자 이하로 입력해주세요.`,
  PASSWORD_INVALID: `비밀번호는 ${VALIDATION_CONSTRAINTS.PASSWORD_MIN_LENGTH}~${VALIDATION_CONSTRAINTS.PASSWORD_MAX_LENGTH}자, 영문과 숫자를 모두 포함해야 합니다.`,
  PASSWORD_WEAK: '비밀번호가 너무 약합니다.',
  PASSWORD_MISMATCH: '비밀번호가 일치하지 않습니다.',

  // Confirm password errors
  CONFIRM_PASSWORD_REQUIRED: '비밀번호 확인을 입력해주세요.',

  // Generic
  INVALID_FORMAT: '올바른 형식이 아닙니다.',
  FIELD_TOO_SHORT: '입력값이 너무 짧습니다.',
  FIELD_TOO_LONG: '입력값이 너무 깁니다.',
};

// ============================================
// Validation Functions
// ============================================

/**
 * Validate email format
 * @param email - Email address to validate
 * @returns Validation result
 */
export const validateEmail = (email: string): FieldValidationResult => {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return { isValid: false, error: ERROR_MESSAGES.EMAIL_REQUIRED };
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return { isValid: false, error: ERROR_MESSAGES.EMAIL_INVALID };
  }

  if (trimmedEmail.length > VALIDATION_CONSTRAINTS.EMAIL_MAX_LENGTH) {
    return { isValid: false, error: ERROR_MESSAGES.EMAIL_TOO_LONG };
  }

  return { isValid: true };
};

/**
 * Validate password format
 * @param password - Password to validate
 * @param requirements - Optional custom password requirements
 * @returns Validation result
 */
export const validatePassword = (
  password: string,
  requirements: PasswordRequirements = DEFAULT_PASSWORD_REQUIREMENTS,
): FieldValidationResult => {
  if (!password) {
    return { isValid: false, error: ERROR_MESSAGES.PASSWORD_REQUIRED };
  }

  if (password.length < requirements.minLength) {
    return { isValid: false, error: ERROR_MESSAGES.PASSWORD_TOO_SHORT };
  }

  if (password.length > requirements.maxLength) {
    return { isValid: false, error: ERROR_MESSAGES.PASSWORD_TOO_LONG };
  }

  if (!PASSWORD_REGEX.test(password)) {
    return { isValid: false, error: ERROR_MESSAGES.PASSWORD_INVALID };
  }

  return { isValid: true };
};

/**
 * Validate name
 * @param name - Name to validate
 * @returns Validation result
 */
export const validateName = (name: string): FieldValidationResult => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return { isValid: false, error: ERROR_MESSAGES.NAME_REQUIRED };
  }

  if (trimmedName.length < VALIDATION_CONSTRAINTS.NAME_MIN_LENGTH) {
    return { isValid: false, error: ERROR_MESSAGES.NAME_TOO_SHORT };
  }

  if (trimmedName.length > VALIDATION_CONSTRAINTS.NAME_MAX_LENGTH) {
    return { isValid: false, error: ERROR_MESSAGES.NAME_TOO_LONG };
  }

  return { isValid: true };
};

/**
 * Check if password and confirmation match
 * @param password - Original password
 * @param confirmPassword - Confirmation password
 * @returns Validation result
 */
export const validatePasswordMatch = (
  password: string,
  confirmPassword: string,
): FieldValidationResult => {
  if (!confirmPassword) {
    return { isValid: false, error: ERROR_MESSAGES.CONFIRM_PASSWORD_REQUIRED };
  }

  if (password && confirmPassword !== password) {
    return { isValid: false, error: ERROR_MESSAGES.PASSWORD_MISMATCH };
  }

  return { isValid: true };
};

// ============================================
// Main Validators
// ============================================

/**
 * Validate registration form
 * @param params - Registration form data and error setter
 * @returns True if validation passes, false otherwise
 *
 * @example
 * ```tsx
 * const isValid = registerValidator({
 *   name: 'John',
 *   email: 'john@example.com',
 *   password: 'password123',
 *   confirmPassword: 'password123',
 *   setErrors: setFormErrors
 * });
 * ```
 */
export const registerValidator = ({
  name,
  email,
  password,
  confirmPassword,
  setErrors,
}: RegisterValidatorParams): boolean => {
  const errors: RegisterErrors = {};

  // Validate name
  const nameValidation = validateName(name);
  if (!nameValidation.isValid) {
    errors.name = nameValidation.error;
  }

  // Validate email
  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
  }

  // Validate password
  const passwordValidation = validatePassword(password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.error;
  }

  // Validate password confirmation
  const passwordMatchValidation = validatePasswordMatch(password, confirmPassword);
  if (!passwordMatchValidation.isValid) {
    errors.confirmPassword = passwordMatchValidation.error;
  }

  // Set errors
  setErrors(errors);

  // Return true if no errors
  return Object.keys(errors).length === 0;
};

/**
 * Validate login form
 * @param params - Login form data and error setter
 * @returns True if validation passes, false otherwise
 *
 * @example
 * ```tsx
 * const isValid = loginValidator({
 *   email: 'john@example.com',
 *   password: 'password123',
 *   setErrors: setFormErrors
 * });
 * ```
 */
export const loginValidator = ({ email, password, setErrors }: LoginValidatorParams): boolean => {
  const errors: LoginErrors = {};

  // Validate email
  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
  }

  // Validate password (only check if exists for login)
  if (!password) {
    errors.password = ERROR_MESSAGES.PASSWORD_REQUIRED;
  }

  // Set errors
  setErrors(errors);

  // Return true if no errors
  return Object.keys(errors).length === 0;
};

// ============================================
// Utility Functions
// ============================================

/**
 * Get password strength level
 * @param password - Password to check
 * @returns Strength level (0-4)
 */
export const getPasswordStrength = (password: string): PasswordStrength => {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  return Math.min(strength, 4) as PasswordStrength;
};

/**
 * Get password strength label
 * @param strength - Strength level (0-4)
 * @returns Strength label
 */
export const getPasswordStrengthLabel = (strength: PasswordStrength): string => {
  const labels: Record<PasswordStrength, string> = {
    [PasswordStrength.VERY_WEAK]: '매우 약함',
    [PasswordStrength.WEAK]: '약함',
    [PasswordStrength.FAIR]: '보통',
    [PasswordStrength.STRONG]: '강함',
    [PasswordStrength.VERY_STRONG]: '매우 강함',
  };
  return labels[strength];
};

/**
 * Clear validation errors
 * @param setErrors - Error setter function
 */
export const clearErrors = <T extends ValidationErrors>(setErrors: (errors: T) => void): void => {
  setErrors({} as T);
};

/**
 * Check if form has any errors
 * @param errors - Validation errors object
 * @returns True if there are errors
 */
export const hasErrors = (errors: ValidationErrors): boolean => {
  return Object.values(errors).some((error) => error && error.length > 0);
};

/**
 * Get first error message from errors object
 * @param errors - Validation errors object
 * @returns First error message or null
 */
export const getFirstError = (errors: ValidationErrors): string | null => {
  const firstError = Object.values(errors).find((error) => error && error.length > 0);
  return firstError ?? null;
};

/**
 * Count total errors
 * @param errors - Validation errors object
 * @returns Number of errors
 */
export const countErrors = (errors: ValidationErrors): number => {
  return Object.values(errors).filter((error) => error && error.length > 0).length;
};

// ============================================
// Exports
// ============================================

export { PasswordStrength } from '@/types/validation.types';

export default {
  registerValidator,
  loginValidator,
  validateEmail,
  validatePassword,
  validateName,
  validatePasswordMatch,
  getPasswordStrength,
  getPasswordStrengthLabel,
  clearErrors,
  hasErrors,
  getFirstError,
  countErrors,
};

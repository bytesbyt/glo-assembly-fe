/**
 * Models Barrel Export
 * Central export point for all domain models and types
 */

// User model exports
export * from './user.model';
export type {
  User,
  UserProfile,
  UserPreferences,
  AuthUser,
  RegisterUserDTO,
  LoginUserDTO,
  GoogleAuthDTO,
  UpdateUserDTO,
} from './user.model';

// Note model exports
export * from './note.model';
export type {
  Note,
  NoteCompletion,
  CategoryInfo,
  CreateNoteDTO,
  CreateNoteWithAIDTO,
  UpdateNoteDTO,
  AISuggestion,
  AISuggestionResult,
  NoteFilters,
  NoteStatistics,
  CalendarQuery,
} from './note.model';

// Auth model exports
export * from './auth.model';
export type {
  AuthState,
  AuthResponse,
  RegisterResponse,
  TokenPayload,
  Session,
  OAuthResponse,
  RequestPasswordResetDTO,
  ResetPasswordDTO,
  ChangePasswordDTO,
  AuthError,
  Permission,
  RolePermissions,
} from './auth.model';

// Calendar model exports
export * from './calendar.model';
export type {
  CalendarEvent,
  RecurringRule,
  DateRange,
  CalendarStatistics,
  DailyCount,
  CategoryStatistics,
  MonthlyStatistics,
  WeeklyPattern,
  HeatmapData,
  CalendarFilters,
  TaskBoardColumn,
  TaskBoard,
} from './calendar.model';

// Note: api.model.ts was removed - API types moved to /types/api.types.ts
// Re-export API types from the new location for backward compatibility
export type {
  ApiResponse,
  ErrorResponse as ApiError,
  PaginatedResponse,
  PaginationParams,
} from '@/types/api.types';

// Common model exports
export * from './common.model';
export type {
  ToastMessage,
  ThemeMode,
  LanguageCode,
  FileInfo,
  ImageDimensions,
  Point,
  Rectangle,
  Color,
  KeyValue,
  SelectOption,
  TreeNode,
  ValidationRule,
  FormField,
  ModalProps,
  ConfirmationOptions,
  Nullable,
  Optional,
  DeepPartial,
  OmitMultiple,
  PickPartial,
  RequireKeys,
} from './common.model';

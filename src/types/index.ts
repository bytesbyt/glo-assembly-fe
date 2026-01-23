/**
 * Types Barrel Export
 * Central export point for all utility types
 */

// ============================================
// Redux Types
// ============================================
export * from './redux.types';
export type {
  RootState,
  AppDispatch,
  AppThunk,
  AuthSliceState,
  NotesSliceState,
  ToastSliceState,
  AsyncActionState,
  PayloadAction,
  ErrorAction,
  ThunkApiConfig,
  AsyncThunkOptions,
  LoginPayload,
  RegisterPayload,
  CreateNotePayload,
  UpdateNotePayload,
  ShowToastPayload,
} from './redux.types';

// ============================================
// API Types
// ============================================
export * from './api.types';
export type {
  HttpMethod,
  HttpHeaders,
  RequestConfig,
  ApiResponse,
  ErrorResponse,
  ValidationErrorResponse,
  PaginationParams,
  PaginatedResponse,
  QueryParams,
  SortParams,
  FilterParams,
  SearchParams,
  FileUploadRequest,
  FileUploadResponse,
  ApiClientConfig,
  ApiEndpoint,
  ApiEndpoints,
  CacheConfig,
  CachedResponse,
  ApiError,
  RetryConfig,
  WsMessage,
  WsConfig,
  RequestStatus,
  AsyncRequest,
} from './api.types';

// ============================================
// Component Types
// ============================================
export * from './component.types';
export type {
  BaseComponentProps,
  PropsWithChildren,
  MuiComponentProps,
  ContainerProps,
  GridProps,
  StackProps,
  FormFieldProps,
  TextInputProps,
  SelectProps,
  SelectOption,
  CheckboxProps,
  RadioGroupProps,
  FormProps,
  ButtonProps,
  IconButtonProps,
  LinkProps,
  MenuProps,
  MenuItemProps,
  ModalProps,
  DialogAction,
  TableProps,
  TableColumn,
  TablePagination,
  CardProps,
  ListProps,
  AlertProps,
  SnackbarProps,
  ProgressProps,
  EventHandlers,
  UseToggleReturn,
  UseAsyncReturn,
  UseFormReturn,
} from './component.types';

// ============================================
// Environment Types
// ============================================
export * from './env.types';
export type {
  ImportMetaEnv,
  ImportMeta,
  NodeEnv,
  AppEnvironment,
  AppConfig,
  AppSettings,
  ApiConfig,
  AuthConfig,
  AuthProviderConfig,
  FeatureFlags,
  ThemeConfig,
  I18nConfig,
  StorageConfig,
  AnalyticsConfig,
  SentryConfig,
  BuildConfig,
  ServerConfig,
  ProxyOptions,
  CorsOptions,
} from './env.types';

// ============================================
// Utility Types
// ============================================
export * from './utility.types';
export type {
  // Primitive utilities
  Nullable,
  Optional,
  Maybe,
  NonNullable,
  Primitive,
  Falsy,
  Nullish,

  // Object utilities
  DeepPartial,
  DeepRequired,
  DeepReadonly,
  Mutable,
  DeepMutable,
  PartialBy,
  RequiredBy,
  ReadonlyBy,
  WritableKeys,
  ReadonlyKeys,

  // String utilities
  StringLiteral,
  UppercaseString,
  LowercaseString,
  CapitalizeString,
  Join,
  Split,

  // Array/Tuple utilities
  ArrayElement,
  TupleToUnion,
  Head,
  Last,
  Tail,
  Length,
  HasTail,

  // Function utilities
  Arguments,
  ReturnType,
  AsyncReturnType,
  ConstructorParameters,
  InstanceType,
  Promisify,

  // Union utilities
  UnionToIntersection,
  UnionToTuple,
  NonNullableUnion,

  // Conditional utilities
  IfEquals,
  IfAny,
  IfNever,
  IfUnknown,
  IsAny,
  IsNever,
  IsUnknown,

  // Key/Value utilities
  Keys,
  Values,
  GetValue,
  Entry,
  FromEntries,

  // Pattern matching
  Match,
  Exhaustive,

  // Branded types
  Brand,
  UUID,
  Email,
  URL,
  DateString,
  JSONString,
  PositiveNumber,
  Integer,
  Percentage,

  // Validation
  ValidationResult,
  Validator,
  TypePredicate,

  // JSON types
  JSONPrimitive,
  JSONObject,
  JSONArray,
  JSONValue,

  // React utilities
  PropsWithRef,
  HTMLProps,
  ComponentProps,
  IntrinsicElementProps,
} from './utility.types';

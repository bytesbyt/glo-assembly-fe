/**
 * API Utility Types
 * Types for API communication, HTTP utilities, and data fetching
 */

import type { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

// ============================================
// HTTP Types
// ============================================

/**
 * HTTP methods
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

/**
 * HTTP headers
 */
export interface HttpHeaders {
  'Content-Type'?: string;
  Authorization?: string;
  Accept?: string;
  'Accept-Language'?: string;
  'Cache-Control'?: string;
  [key: string]: string | undefined;
}

/**
 * Request configuration
 */
export interface RequestConfig extends Omit<AxiosRequestConfig, 'url' | 'method'> {
  retry?: number;
  retryDelay?: number;
  cache?: boolean;
  cacheTime?: number;
}

// ============================================
// Response Types
// ============================================

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T = unknown> {
  data: T;
  message: string;
  success: boolean;
  timestamp?: string;
  metadata?: ResponseMetadata;
}

/**
 * Response metadata
 */
export interface ResponseMetadata {
  requestId?: string;
  processingTime?: number;
  version?: string;
  [key: string]: string | number | boolean | null | undefined;
}

/**
 * Error response
 */
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode?: number;
  details?: ErrorDetails;
  stack?: string; // Only in development
}

/**
 * Error details
 */
export interface ErrorDetails {
  field?: string;
  code?: string;
  context?: Record<string, unknown>;
  timestamp?: string;
}

/**
 * Validation error response
 */
export interface ValidationErrorResponse extends ErrorResponse {
  errors: ValidationError[];
}

/**
 * Single validation error
 */
export interface ValidationError {
  field: string;
  message: string;
  value?: string | string[] | number | null;
  constraint?: string;
}

// ============================================
// Pagination Types
// ============================================

/**
 * Paginated request parameters
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
  cursor?: string;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  nextCursor?: string;
  prevCursor?: string;
}

/**
 * Cursor-based pagination
 */
export interface CursorPagination {
  next?: string | null;
  previous?: string | null;
  hasMore: boolean;
}

// ============================================
// Query Types
// ============================================

/**
 * Query parameters
 */
export interface QueryParams {
  [key: string]: string | number | boolean | string[] | undefined;
}

/**
 * Sort parameters
 */
export interface SortParams {
  field: string;
  order: 'asc' | 'desc';
}

/**
 * Filter parameters
 */
export interface FilterParams {
  [field: string]: FilterValue;
}

/**
 * Filter value types
 */
export type FilterValue = string | number | boolean | Date | FilterRange | FilterIn | FilterPattern;

/**
 * Range filter
 */
export interface FilterRange {
  from: number | Date;
  to: number | Date;
}

/**
 * In filter (multiple values)
 */
export interface FilterIn {
  values: (string | number)[];
}

/**
 * Pattern filter (regex/like)
 */
export interface FilterPattern {
  pattern: string;
  flags?: string;
}

/**
 * Search parameters
 */
export interface SearchParams {
  query: string;
  fields?: string[];
  fuzzy?: boolean;
  highlight?: boolean;
}

// ============================================
// File Upload Types
// ============================================

/**
 * File upload request
 */
export interface FileUploadRequest {
  file: File | Blob;
  metadata?: FileMetadata;
  onProgress?: (progress: UploadProgress) => void;
}

/**
 * File metadata
 */
export interface FileMetadata {
  name?: string;
  description?: string;
  tags?: string[];
  folder?: string;
  [key: string]: string | number | boolean | string[] | undefined;
}

/**
 * Upload progress
 */
export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
  speed?: number; // bytes per second
  remainingTime?: number; // seconds
}

/**
 * File upload response
 */
export interface FileUploadResponse {
  id: string;
  url: string;
  publicUrl?: string;
  thumbnailUrl?: string;
  metadata: {
    filename: string;
    size: number;
    mimeType: string;
    uploadedAt: string;
    dimensions?: {
      width: number;
      height: number;
    };
  };
}

// ============================================
// API Client Types
// ============================================

/**
 * API client configuration
 */
export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  headers?: HttpHeaders;
  withCredentials?: boolean;
  interceptors?: {
    request?: RequestInterceptor[];
    response?: ResponseInterceptor[];
  };
}

/**
 * Request interceptor
 */
export interface RequestInterceptor {
  onFulfilled?: (config: AxiosRequestConfig) => AxiosRequestConfig | Promise<AxiosRequestConfig>;
  onRejected?: (error: unknown) => unknown;
}

/**
 * Response interceptor
 */
export interface ResponseInterceptor {
  onFulfilled?: (response: AxiosResponse) => AxiosResponse | Promise<AxiosResponse>;
  onRejected?: (error: unknown) => unknown;
}

/**
 * API endpoint definition
 */
export interface ApiEndpoint {
  url: string;
  method: HttpMethod;
  headers?: HttpHeaders;
  timeout?: number;
  transformRequest?: (data: unknown) => unknown;
  transformResponse?: (data: unknown) => unknown;
}

/**
 * API endpoints collection
 */
export interface ApiEndpoints {
  [key: string]: ApiEndpoint | string;
}

// ============================================
// Cache Types
// ============================================

/**
 * Cache configuration
 */
export interface CacheConfig {
  enabled: boolean;
  ttl: number; // Time to live in milliseconds
  maxSize?: number;
  storage?: 'memory' | 'localStorage' | 'sessionStorage';
  keyGenerator?: (config: AxiosRequestConfig) => string;
}

/**
 * Cached response
 */
export interface CachedResponse<T = unknown> {
  data: T;
  timestamp: number;
  expiresAt: number;
  etag?: string;
}

// ============================================
// Error Handling Types
// ============================================

/**
 * Extended Axios error
 */
export interface ApiError extends AxiosError<ErrorResponse> {
  isRetryable?: boolean;
  retryCount?: number;
  originalRequest?: AxiosRequestConfig;
}

/**
 * Error handler
 */
export type ErrorHandler = (error: ApiError) => void | Promise<void>;

/**
 * Retry configuration
 */
export interface RetryConfig {
  maxAttempts: number;
  delay: number;
  backoff?: 'linear' | 'exponential';
  retryCondition?: (error: ApiError) => boolean;
}

// ============================================
// WebSocket Types
// ============================================

/**
 * WebSocket message
 */
export interface WsMessage<T = unknown> {
  id: string;
  type: string;
  data: T;
  timestamp: string;
}

/**
 * WebSocket configuration
 */
export interface WsConfig {
  url: string;
  protocols?: string[];
  reconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  heartbeatInterval?: number;
}

// ============================================
// Type Guards
// ============================================

export const isApiResponse = <T>(data: unknown): data is ApiResponse<T> => {
  return (
    data !== null &&
    data !== undefined &&
    typeof data === 'object' &&
    'success' in data &&
    'data' in data
  );
};

export const isErrorResponse = (data: unknown): data is ErrorResponse => {
  return (
    data !== null &&
    data !== undefined &&
    typeof data === 'object' &&
    'error' in data &&
    'message' in data
  );
};

export const isPaginatedResponse = <T>(data: unknown): data is PaginatedResponse<T> => {
  return (
    data !== null &&
    data !== undefined &&
    typeof data === 'object' &&
    'items' in data &&
    'pagination' in data
  );
};

export const isApiError = (error: unknown): error is ApiError => {
  return (
    Boolean(error) &&
    typeof error === 'object' &&
    'isAxiosError' in error &&
    error.isAxiosError === true
  );
};

// ============================================
// Utility Types
// ============================================

/**
 * Extract data type from API response
 */
export type ExtractData<T> = T extends ApiResponse<infer U> ? U : never;

/**
 * Request status
 */
export type RequestStatus = 'idle' | 'pending' | 'success' | 'error';

/**
 * Async request state
 */
export interface AsyncRequest<T = unknown> {
  status: RequestStatus;
  data: T | null;
  error: Error | null;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
}

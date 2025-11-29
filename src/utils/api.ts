/**
 * API Utility
 * Axios instance configuration and error handling
 */

import axios, {
  type AxiosInstance,
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
  type AxiosRequestConfig,
} from 'axios';

/**
 * API error response structure
 */
export interface ApiErrorResponse {
  message?: string;
  error?: string;
  statusCode?: number;
  timestamp?: string;
  path?: string;
  details?: unknown;
}

/**
 * Extended Axios error with typed response
 */
export interface ApiError extends AxiosError<ApiErrorResponse> {
  response?: AxiosResponse<ApiErrorResponse>;
}

/**
 * API request configuration
 */
export interface ApiRequestConfig extends AxiosRequestConfig {
  skipAuth?: boolean;
  retry?: number;
  retryDelay?: number;
}

/**
 * Token storage interface
 */
interface TokenStorage {
  getToken: () => string | null;
  setToken: (token: string) => void;
  removeToken: () => void;
}

/**
 * API configuration
 */
interface ApiConfig {
  baseURL: string;
  timeout?: number;
  withCredentials?: boolean;
}

/**
 * HTTP status codes enum
 */
export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  TOO_MANY_REQUESTS = 429,
  INTERNAL_SERVER_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
}

/**
 * Error messages
 */
const ERROR_MESSAGES = {
  UNAUTHORIZED: '인증에 실패했습니다.',
  NETWORK_ERROR: '네트워크 오류가 발생했습니다.',
  TIMEOUT: '요청 시간이 초과되었습니다.',
  UNKNOWN: '요청 처리 중 오류가 발생했습니다.',
  SERVER_ERROR: '서버 오류가 발생했습니다.',
} as const;

/**
 * Token storage implementation using sessionStorage
 */
const tokenStorage: TokenStorage = {
  getToken: (): string | null => sessionStorage.getItem('token'),
  setToken: (token: string): void => {
    sessionStorage.setItem('token', token);
  },
  removeToken: (): void => {
    sessionStorage.removeItem('token');
  },
};

/**
 * Get API base URL from environment variables
 */
const getBaseURL = (): string => {
  const prodURL = import.meta.env.VITE_API_BASE_URL as string | undefined;
  const localURL = import.meta.env.VITE_LOCAL_API_BASE_URL as string | undefined;

  return prodURL ?? localURL ?? 'http://localhost:3000/api';
};

/**
 * API configuration
 */
const apiConfig: ApiConfig = {
  baseURL: getBaseURL(),
  timeout: 30000, // 30 seconds
  withCredentials: false,
};

/**
 * Extract error message from API error
 *
 * @param error - The error object from API call
 * @returns Human-readable error message
 *
 * @example
 * ```typescript
 * try {
 *   const response = await api.get('/users');
 * } catch (error) {
 *   const message = extractErrorMessage(error);
 *   console.error(message);
 * }
 * ```
 */
export const extractErrorMessage = (error: unknown): string => {
  // Type guard for Axios error
  if (axios.isAxiosError(error)) {
    const axiosError = error as ApiError;

    // Check for specific error message in response
    if (axiosError.response?.data?.message) {
      return axiosError.response.data.message;
    }

    if (axiosError.response?.data?.error) {
      return axiosError.response.data.error;
    }

    // Handle specific status codes
    if (axiosError.response?.status === HttpStatus.UNAUTHORIZED) {
      return ERROR_MESSAGES.UNAUTHORIZED;
    }

    if (axiosError.response?.status === HttpStatus.INTERNAL_SERVER_ERROR) {
      return ERROR_MESSAGES.SERVER_ERROR;
    }

    // Handle network errors
    if (axiosError.code === 'ERR_NETWORK') {
      return ERROR_MESSAGES.NETWORK_ERROR;
    }

    // Handle timeout
    if (axiosError.code === 'ECONNABORTED') {
      return ERROR_MESSAGES.TIMEOUT;
    }

    // Use Axios error message if available
    if (axiosError.message) {
      return axiosError.message;
    }
  }

  // Handle regular Error objects
  if (error instanceof Error) {
    return error.message;
  }

  // Handle string errors
  if (typeof error === 'string') {
    return error;
  }

  // Default error message
  return ERROR_MESSAGES.UNKNOWN;
};

/**
 * Create Axios instance with configuration
 */
export const api: AxiosInstance = axios.create(apiConfig);

/**
 * Request interceptor for adding authentication token
 */
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = tokenStorage.getToken();

    if (token && !(config as ApiRequestConfig).skipAuth) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    // Add request timestamp for debugging
    config.headers['X-Request-Time'] = new Date().toISOString();

    return config;
  },
  (error: AxiosError): Promise<AxiosError> => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  },
);

/**
 * Response interceptor for handling errors
 */
api.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    // Log response time in development
    if (import.meta.env.DEV) {
      const requestTime = response.config.headers['X-Request-Time'];
      if (requestTime) {
        const duration = Date.now() - new Date(requestTime as string).getTime();
        console.info(
          `API ${response.config.method?.toUpperCase()} ${response.config.url}: ${duration}ms`,
        );
      }
    }
    return response;
  },
  (error: ApiError): Promise<ApiError> => {
    // Handle 401 Unauthorized
    if (error.response?.status === HttpStatus.UNAUTHORIZED) {
      tokenStorage.removeToken();

      // Redirect to login if not already on auth pages
      const currentPath = window.location.pathname;
      const isAuthPage = currentPath.includes('/login') || currentPath.includes('/register');

      if (!isAuthPage) {
        window.location.href = '/login';
      }
    }

    // Handle network errors
    if (!error.response && error.code === 'ERR_NETWORK') {
      error.message = ERROR_MESSAGES.NETWORK_ERROR;
    }

    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      error.message = ERROR_MESSAGES.TIMEOUT;
    }

    // Log errors in development
    if (import.meta.env.DEV) {
      console.error('API Error:', {
        url: error.config?.url,
        method: error.config?.method,
        status: error.response?.status,
        message: extractErrorMessage(error),
      });
    }

    return Promise.reject(error);
  },
);

/**
 * Type guard to check if error is an API error
 *
 * @param error - Error to check
 * @returns True if error is an ApiError
 */
export const isApiError = (error: unknown): error is ApiError => {
  return axios.isAxiosError(error);
};

/**
 * Type guard to check for specific HTTP status
 *
 * @param error - Error to check
 * @param status - HTTP status code
 * @returns True if error has the specified status
 */
export const hasHttpStatus = (error: unknown, status: HttpStatus): boolean => {
  return isApiError(error) && error.response?.status === status;
};

/**
 * Retry failed request with exponential backoff
 *
 * @param fn - Function that returns a promise
 * @param retries - Number of retries
 * @param delay - Initial delay in milliseconds
 * @returns Promise with the result
 */
export const retryRequest = async <T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 1000,
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) {
      throw error;
    }

    // Don't retry on 4xx errors (client errors)
    if (
      isApiError(error) &&
      error.response?.status &&
      error.response.status >= 400 &&
      error.response.status < 500
    ) {
      throw error;
    }

    // Wait with exponential backoff
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Retry with increased delay
    return retryRequest(fn, retries - 1, delay * 2);
  }
};

/**
 * Create API endpoints helper
 *
 * @param endpoints - Object with endpoint definitions
 * @returns Typed endpoints object
 *
 * @example
 * ```typescript
 * const endpoints = createEndpoints({
 *   users: '/users',
 *   posts: '/posts',
 *   comments: (postId: string) => `/posts/${postId}/comments`
 * });
 * ```
 */
export const createEndpoints = <T extends Record<string, string | ((...args: any[]) => string)>>(
  endpoints: T,
): T => endpoints;

/**
 * Common API endpoints
 */
export const endpoints = createEndpoints({
  // Auth
  login: '/auth/login',
  register: '/auth/register',
  logout: '/auth/logout',
  refresh: '/auth/refresh',
  profile: '/auth/profile',

  // Notes
  notes: '/notes',
  note: (id: string) => `/notes/${id}`,
  notesByCategory: (category: string) => `/notes/category/${category}`,
  notesSearch: '/notes/search',

  // Collections
  collections: '/collections',
  collection: (id: string) => `/collections/${id}`,
  collectionNotes: (id: string) => `/collections/${id}/notes`,

  // Calendar
  calendar: '/calendar',
  calendarEvents: '/calendar/events',

  // User
  user: '/user',
  userSettings: '/user/settings',
  userPreferences: '/user/preferences',
});

// Default export for backward compatibility
export default api;

/**
 * Environment and Configuration Types
 * Types for environment variables, app configuration, and feature flags
 */

// ============================================
// Environment Variables
// ============================================

/**
 * Vite environment variables
 * Add VITE_ prefix for client-side env vars
 */
// Note: ThemeConfig is defined in @/theme/types.ts
// as it's specific to theme domain
import type { ThemeConfig } from '@/theme/types';

export interface ImportMetaEnv {
  // API Configuration
  readonly VITE_LOCAL_API_BASE_URL: string;
  readonly VITE_PROD_BACKEND: string;
  readonly VITE_API_BASE_URL?: string;

  // Third-party Services
  readonly VITE_GOOGLE_CLIENT_ID: string;
  readonly VITE_APP_CLOUDINARY_CLOUD_NAME: string;
  readonly VITE_APP_CLOUDINARY_PRESET: string;

  // App Configuration
  readonly VITE_APP_NAME?: string;
  readonly VITE_APP_VERSION?: string;
  readonly VITE_APP_ENVIRONMENT?: AppEnvironment;

  // Feature Flags
  readonly VITE_ENABLE_AI_FEATURES?: string;
  readonly VITE_ENABLE_ANALYTICS?: string;
  readonly VITE_ENABLE_DEBUG?: string;

  // Development
  readonly MODE: 'development' | 'production' | 'test';
  readonly DEV: boolean;
  readonly PROD: boolean;
  readonly SSR: boolean;
  readonly BASE_URL: string;
}

/**
 * Extend ImportMeta interface
 */
export interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * Node environment
 */
export type NodeEnv = 'development' | 'production' | 'test';

/**
 * App environment
 */
export type AppEnvironment = 'local' | 'development' | 'staging' | 'production';

// ============================================
// Application Configuration
// ============================================

/**
 * App configuration
 */
export interface AppConfig {
  app: AppSettings;
  api: ApiConfig;
  auth: AuthConfig;
  features: FeatureFlags;
  theme: ThemeConfig;
  i18n: I18nConfig;
  storage: StorageConfig;
  analytics?: AnalyticsConfig;
  sentry?: SentryConfig;
}

/**
 * App settings
 */
export interface AppSettings {
  name: string;
  version: string;
  description?: string;
  environment: AppEnvironment;
  debug: boolean;
  maintenance: boolean;
  baseUrl: string;
}

/**
 * API configuration
 */
export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
  headers?: Record<string, string>;
  withCredentials: boolean;
}

/**
 * Authentication configuration
 */
export interface AuthConfig {
  tokenKey: string;
  refreshTokenKey?: string;
  tokenExpiry: number; // milliseconds
  refreshThreshold: number; // milliseconds before expiry
  loginUrl: string;
  logoutUrl: string;
  refreshUrl?: string;
  providers: AuthProviderConfig[];
}

/**
 * Auth provider configuration
 */
export interface AuthProviderConfig {
  name: 'local' | 'google' | 'facebook' | 'github';
  enabled: boolean;
  clientId?: string;
  scope?: string[];
  redirectUrl?: string;
}

/**
 * Feature flags
 */
export interface FeatureFlags {
  aiFeatures: boolean;
  voiceInput: boolean;
  imageUpload: boolean;
  calendar: boolean;
  notifications: boolean;
  darkMode: boolean;
  offlineMode: boolean;
  betaFeatures: boolean;
  [key: string]: boolean; // Allow custom feature flags
}

// Re-export ThemeConfig for convenience
export type { ThemeConfig } from '@/theme/types';

/**
 * Custom theme
 */
export interface CustomTheme {
  name: string;
  palette: Record<string, string>;
  typography?: Record<
    string,
    | string
    | number
    | { fontSize?: string; fontWeight?: string | number; lineHeight?: string | number }
  >;
}

/**
 * Internationalization configuration
 */
export interface I18nConfig {
  defaultLocale: string;
  supportedLocales: string[];
  fallbackLocale: string;
  loadPath: string;
  detection: LocaleDetection;
}

/**
 * Locale detection
 */
export interface LocaleDetection {
  order: ('querystring' | 'cookie' | 'localStorage' | 'navigator' | 'path')[];
  caches: ('cookie' | 'localStorage')[];
  cookieName?: string;
  localStorageKey?: string;
}

/**
 * Storage configuration
 */
export interface StorageConfig {
  type: 'localStorage' | 'sessionStorage' | 'indexedDB';
  prefix: string;
  version: number;
  migrations?: StorageMigration[];
}

/**
 * Storage migration
 */
export interface StorageMigration {
  version: number;
  migrate: <T = unknown>(oldData: T) => T;
}

/**
 * Analytics configuration
 */
export interface AnalyticsConfig {
  enabled: boolean;
  provider: 'google' | 'mixpanel' | 'amplitude' | 'custom';
  trackingId?: string;
  options?: Record<string, string | number | boolean>;
  events?: AnalyticsEvent[];
}

/**
 * Analytics event
 */
export interface AnalyticsEvent {
  name: string;
  category: string;
  track: boolean;
  properties?: Record<string, string | number | boolean | Record<string, unknown>>;
}

/**
 * Sentry configuration
 */
export interface SentryConfig {
  enabled: boolean;
  dsn: string;
  environment: string;
  tracesSampleRate: number;
  debug: boolean;
  integrations?: string[];
  beforeSend?: <TEvent = unknown>(event: TEvent) => TEvent | null;
}

// ============================================
// Build Configuration
// ============================================

/**
 * Build configuration
 */
export interface BuildConfig {
  outDir: string;
  assetsDir: string;
  sourcemap: boolean | 'inline' | 'hidden';
  minify: boolean | 'terser' | 'esbuild';
  target: string | string[];
  polyfillDynamicImport: boolean;
  cssCodeSplit: boolean;
  rollupOptions?: RollupOptions;
}

/**
 * Rollup options
 */
export interface RollupOptions {
  input?: string | string[] | Record<string, string>;
  external?: string[];
  plugins?: Array<Record<string, unknown>>;
  output?: {
    dir?: string;
    format?: 'es' | 'cjs' | 'umd' | 'iife';
    globals?: Record<string, string>;
    manualChunks?: Record<string, string[]>;
  };
}

// ============================================
// Server Configuration
// ============================================

/**
 * Dev server configuration
 */
export interface ServerConfig {
  host?: string | boolean;
  port?: number;
  https?: boolean | { cert: string; key: string };
  open?: boolean | string;
  proxy?: Record<string, ProxyOptions>;
  cors?: boolean | CorsOptions;
  headers?: Record<string, string>;
}

/**
 * Proxy options
 */
export interface ProxyOptions {
  target: string;
  changeOrigin?: boolean;
  rewrite?: (path: string) => string;
  ws?: boolean;
  secure?: boolean;
}

/**
 * CORS options
 */
export interface CorsOptions {
  origin?: boolean | string | string[];
  methods?: string[];
  allowedHeaders?: string[];
  exposedHeaders?: string[];
  credentials?: boolean;
  maxAge?: number;
}

// ============================================
// Helper Functions
// ============================================

/**
 * Get environment variable with fallback
 */
export const getEnvVar = (key: keyof ImportMetaEnv, fallback?: string): string => {
  return import.meta.env[key] || fallback || '';
};

/**
 * Check if feature is enabled
 */
export const isFeatureEnabled = (feature: keyof FeatureFlags): boolean => {
  const value = import.meta.env[`VITE_ENABLE_${feature.toUpperCase()}`];
  return value === 'true' || value === '1';
};

/**
 * Get current environment
 */
export const getCurrentEnvironment = (): AppEnvironment => {
  return (import.meta.env.VITE_APP_ENVIRONMENT as AppEnvironment) || 'local';
};

/**
 * Check if development mode
 */
export const isDevelopment = (): boolean => {
  return import.meta.env.DEV;
};

/**
 * Check if production mode
 */
export const isProduction = (): boolean => {
  return import.meta.env.PROD;
};

/**
 * Get API base URL based on environment
 */
export const getApiBaseUrl = (): string => {
  if (isProduction()) {
    return import.meta.env.VITE_PROD_BACKEND;
  }
  return import.meta.env.VITE_LOCAL_API_BASE_URL;
};

// ============================================
// Type Guards
// ============================================

export const isValidEnvironment = (env: string): env is AppEnvironment => {
  return ['local', 'development', 'staging', 'production'].includes(env);
};

export const hasRequiredEnvVars = (): boolean => {
  const required: (keyof ImportMetaEnv)[] = [
    'VITE_LOCAL_API_BASE_URL',
    'VITE_GOOGLE_CLIENT_ID',
    'VITE_APP_CLOUDINARY_CLOUD_NAME',
    'VITE_APP_CLOUDINARY_PRESET',
  ];

  return required.every((key) => Boolean(import.meta.env[key]));
};

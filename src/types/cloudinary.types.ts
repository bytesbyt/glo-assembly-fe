/**
 * Cloudinary Types
 * Type definitions for Cloudinary upload widget and related functionality
 */

// ============================================
// Widget Configuration
// ============================================

/**
 * Cloudinary widget configuration options
 */
export interface CloudinaryWidgetConfig {
  cloudName: string;
  uploadPreset: string;
  sources?: string[];
  multiple?: boolean;
  maxFiles?: number;
  maxFileSize?: number;
  maxImageWidth?: number;
  maxImageHeight?: number;
  cropping?: boolean;
  croppingAspectRatio?: number;
  folder?: string;
  tags?: string[];
  resourceType?: 'image' | 'video' | 'raw' | 'auto';
  clientAllowedFormats?: string[];
  theme?: 'default' | 'white' | 'minimal' | 'purple';
  showAdvancedOptions?: boolean;
  showCompletedButton?: boolean;
  showSkipCropButton?: boolean;
}

// ============================================
// Upload Results
// ============================================

/**
 * Upload result info from Cloudinary
 */
export interface CloudinaryUploadInfo {
  secure_url: string;
  public_id: string;
  url: string;
  thumbnail_url?: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  type: string;
  created_at: string;
  tags?: string[];
  resource_type?: string;
  original_filename?: string;
  api_key?: string;
  asset_id?: string;
  version?: number;
  version_id?: string;
  signature?: string;
  etag?: string;
  placeholder?: boolean;
  [key: string]: any;
}

/**
 * Upload result from Cloudinary widget
 */
export interface CloudinaryUploadResult {
  event: CloudinaryEventType;
  info?: CloudinaryUploadInfo;
}

/**
 * Upload error from Cloudinary
 */
export interface CloudinaryUploadError {
  status: string;
  statusText?: string;
  message?: string;
  code?: string;
}

// ============================================
// Widget Instance
// ============================================

/**
 * Cloudinary widget instance methods
 */
export interface CloudinaryWidget {
  open: () => void;
  close: () => void;
  destroy: () => void;
  hide: () => void;
  show: () => void;
  minimize: () => void;
  isShowing: () => boolean;
  isMinimized: () => boolean;
  isDestroyed: () => boolean;
  update: (options: Partial<CloudinaryWidgetConfig>) => void;
}

/**
 * Cloudinary global object methods
 */
export interface CloudinaryGlobal {
  createUploadWidget: (
    config: CloudinaryWidgetConfig,
    callback: CloudinaryWidgetCallback,
  ) => CloudinaryWidget;
  openUploadWidget: (config: CloudinaryWidgetConfig, callback: CloudinaryWidgetCallback) => void;
  applyUploadWidget: (
    element: HTMLElement,
    config: CloudinaryWidgetConfig,
    callback: CloudinaryWidgetCallback,
  ) => void;
}

// ============================================
// Event Types
// ============================================

/**
 * Cloudinary widget event types
 */
export type CloudinaryEventType =
  | 'success'
  | 'upload-added'
  | 'queues-start'
  | 'queues-end'
  | 'close'
  | 'display-changed'
  | 'publicid'
  | 'tags'
  | 'abort'
  | 'batch-cancelled'
  | 'source-changed';

/**
 * Cloudinary widget callback function
 */
export type CloudinaryWidgetCallback = (
  error: CloudinaryUploadError | null,
  result: CloudinaryUploadResult | null,
) => void;

// ============================================
// Component Props
// ============================================

/**
 * Props for CloudinaryUploadWidget component
 */
export interface CloudinaryUploadWidgetProps {
  /** Callback when image is successfully uploaded */
  uploadImage: (url: string, info?: CloudinaryUploadInfo) => void;
  /** Render prop for triggering the upload widget */
  children: (openWidget: () => void) => React.ReactNode;
  /** Optional callback for upload errors */
  onError?: (error: CloudinaryUploadError) => void;
  /** Optional callback for widget events */
  onEvent?: (event: CloudinaryEventType, info?: CloudinaryUploadInfo) => void;
  /** Optional widget configuration overrides */
  options?: Partial<CloudinaryWidgetConfig>;
  /** Maximum number of files to upload */
  maxFiles?: number;
  /** Maximum file size in bytes */
  maxFileSize?: number;
  /** Allowed file formats */
  allowedFormats?: string[];
  /** Widget theme */
  theme?: CloudinaryWidgetConfig['theme'];
}

// ============================================
// Transformation Types
// ============================================

/**
 * Cloudinary image transformation options
 */
export interface CloudinaryTransformation {
  width?: number | string;
  height?: number | string;
  crop?:
    | 'scale'
    | 'fit'
    | 'limit'
    | 'mfit'
    | 'fill'
    | 'lfill'
    | 'pad'
    | 'lpad'
    | 'mpad'
    | 'crop'
    | 'thumb'
    | 'imagga_crop'
    | 'imagga_scale';
  gravity?:
    | 'north_west'
    | 'north'
    | 'north_east'
    | 'west'
    | 'center'
    | 'east'
    | 'south_west'
    | 'south'
    | 'south_east'
    | 'auto'
    | 'auto:face';
  quality?: number | 'auto' | 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low';
  format?: 'auto' | 'png' | 'jpg' | 'gif' | 'webp' | 'avif';
  fetch_format?: 'auto' | 'png' | 'jpg' | 'gif' | 'webp' | 'avif';
  effect?: string;
  opacity?: number;
  border?: string;
  background?: string;
  overlay?: string;
  underlay?: string;
  radius?: number | string;
  angle?: number;
  transformation?: CloudinaryTransformation | CloudinaryTransformation[];
}

// ============================================
// Utility Types
// ============================================

/**
 * Cloudinary resource type
 */
export type CloudinaryResourceType = 'image' | 'video' | 'raw' | 'auto';

/**
 * Cloudinary upload source
 */
export type CloudinaryUploadSource =
  | 'local'
  | 'url'
  | 'camera'
  | 'facebook'
  | 'dropbox'
  | 'google_drive'
  | 'instagram'
  | 'shutterstock'
  | 'getty'
  | 'istock'
  | 'unsplash';

/**
 * Cloudinary theme option
 */
export type CloudinaryTheme = 'default' | 'white' | 'minimal' | 'purple';

// ============================================
// Global Type Extensions
// ============================================

/**
 * Extend Window interface for Cloudinary
 */
declare global {
  interface Window {
    cloudinary?: CloudinaryGlobal;
  }
}

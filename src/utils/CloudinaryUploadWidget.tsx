/**
 * Cloudinary Upload Widget Component
 * Wrapper for Cloudinary's upload widget for image uploads
 */

import React, { useEffect, useRef, useCallback, useMemo } from 'react';

// Types
import type {
  CloudinaryWidget,
  CloudinaryWidgetConfig,
  CloudinaryUploadWidgetProps,
  CloudinaryUploadError,
  CloudinaryUploadResult,
} from '@/types/cloudinary.types';

// ============================================
// Constants
// ============================================

const CLOUD_NAME = import.meta.env.VITE_APP_CLOUDINARY_CLOUD_NAME as string;
const UPLOAD_PRESET = import.meta.env.VITE_APP_CLOUDINARY_PRESET as string;
const WIDGET_SCRIPT_SRC = 'https://widget.cloudinary.com/v2.0/global/all.js';

/**
 * Default widget configuration
 */
const DEFAULT_WIDGET_CONFIG: Partial<CloudinaryWidgetConfig> = {
  sources: ['local', 'url', 'camera'],
  multiple: false,
  maxFiles: 1,
  maxFileSize: 10000000, // 10MB
  resourceType: 'image',
  clientAllowedFormats: ['png', 'jpg', 'jpeg', 'gif', 'webp'],
  theme: 'minimal',
  showAdvancedOptions: false,
  showCompletedButton: true,
  showSkipCropButton: true,
};

// ============================================
// Custom Hooks
// ============================================

/**
 * Custom hook to load Cloudinary widget script
 * @param onLoad - Callback when script loads successfully
 * @param onError - Callback when script fails to load
 * @returns Whether the script is loaded
 */
const useCloudinaryScript = (onLoad?: () => void, onError?: (error: Error) => void): boolean => {
  const isLoadedRef = useRef(false);

  useEffect(() => {
    // Check if script is already loaded
    if (window.cloudinary?.createUploadWidget) {
      isLoadedRef.current = true;
      onLoad?.();
      return;
    }

    // Check if script tag already exists
    let script = document.querySelector<HTMLScriptElement>(`script[src="${WIDGET_SCRIPT_SRC}"]`);

    if (!script) {
      // Create and append script
      script = document.createElement('script');
      script.src = WIDGET_SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }

    // Handle script load
    const handleLoad = () => {
      isLoadedRef.current = true;
      onLoad?.();
    };

    // Handle script error
    const handleError = () => {
      const error = new Error('[Cloudinary] Failed to load widget script');
      console.error(error);
      onError?.(error);
    };

    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });

    // Cleanup
    return () => {
      if (script) {
        script.removeEventListener('load', handleLoad);
        script.removeEventListener('error', handleError);
      }
    };
  }, [onLoad, onError]);

  return isLoadedRef.current;
};

// ============================================
// Component
// ============================================

/**
 * CloudinaryUploadWidget Component
 *
 * A React wrapper for Cloudinary's upload widget that provides:
 * - Automatic script loading
 * - TypeScript support
 * - Error handling
 * - Customizable configuration
 * - Render prop pattern for flexibility
 *
 * @example
 * ```tsx
 * <CloudinaryUploadWidget
 *   uploadImage={(url, info) => {
 *     console.log('Uploaded:', url);
 *   }}
 *   onError={(error) => {
 *     console.error('Upload failed:', error);
 *   }}
 * >
 *   {(openWidget) => (
 *     <button onClick={openWidget}>Upload Image</button>
 *   )}
 * </CloudinaryUploadWidget>
 * ```
 */
export const CloudinaryUploadWidget: React.FC<CloudinaryUploadWidgetProps> = ({
  uploadImage,
  children,
  onError,
  onEvent,
  options = {},
  maxFiles = 1,
  maxFileSize = 10000000,
  allowedFormats = ['png', 'jpg', 'jpeg', 'gif', 'webp'],
  theme = 'minimal',
}) => {
  const widgetRef = useRef<CloudinaryWidget | null>(null);
  const isInitializedRef = useRef(false);

  /**
   * Create widget configuration
   */
  const widgetConfig = useMemo<CloudinaryWidgetConfig>(
    () => ({
      cloudName: CLOUD_NAME,
      uploadPreset: UPLOAD_PRESET,
      ...DEFAULT_WIDGET_CONFIG,
      ...options,
      multiple: maxFiles > 1,
      maxFiles,
      maxFileSize,
      clientAllowedFormats: allowedFormats,
      theme,
    }),
    [options, maxFiles, maxFileSize, allowedFormats, theme],
  );

  /**
   * Initialize the widget
   */
  const initializeWidget = useCallback(() => {
    // Check for required environment variables
    if (!CLOUD_NAME || !UPLOAD_PRESET) {
      const error: CloudinaryUploadError = {
        status: 'error',
        message: '[Cloudinary] Missing environment variables',
      };
      console.error(error.message);
      onError?.(error);
      return;
    }

    // Check if Cloudinary API is available
    if (!window.cloudinary?.createUploadWidget) {
      const error: CloudinaryUploadError = {
        status: 'error',
        message: '[Cloudinary] Widget API not available',
      };
      console.error(error.message);
      onError?.(error);
      return;
    }

    // Prevent multiple initializations
    if (isInitializedRef.current) {
      return;
    }

    // Create widget instance
    try {
      widgetRef.current = window.cloudinary.createUploadWidget(
        widgetConfig,
        (error: CloudinaryUploadError | null, result: CloudinaryUploadResult | null) => {
          // Handle errors
          if (error) {
            console.error('[Cloudinary] Upload error:', error);
            onError?.(error);
            return;
          }

          // Handle results
          if (result) {
            // Trigger event callback with proper typing
            if (result.info) {
              onEvent?.(result.event, result.info);
            } else {
              // For events without info, pass undefined
              onEvent?.(result.event, undefined);
            }

            // Handle successful upload
            if (result.event === 'success' && result.info) {
              uploadImage(result.info.secure_url, result.info);
            }
          }
        },
      );

      isInitializedRef.current = true;
    } catch (error) {
      const uploadError: CloudinaryUploadError = {
        status: 'error',
        message: `[Cloudinary] Failed to create widget: ${error instanceof Error ? error.message : String(error)}`,
      };
      console.error(uploadError.message);
      onError?.(uploadError);
    }
  }, [uploadImage, onError, onEvent, widgetConfig]);

  /**
   * Open the upload widget
   */
  const openWidget = useCallback(() => {
    if (!widgetRef.current) {
      console.warn('[Cloudinary] Widget is not ready yet');
      // Try to initialize if not ready
      initializeWidget();
      return;
    }

    try {
      widgetRef.current.open();
    } catch (error) {
      const uploadError: CloudinaryUploadError = {
        status: 'error',
        message: `[Cloudinary] Failed to open widget: ${error instanceof Error ? error.message : String(error)}`,
      };
      console.error(uploadError.message);
      onError?.(uploadError);
    }
  }, [initializeWidget, onError]);

  /**
   * Load script and initialize widget
   */
  useCloudinaryScript(initializeWidget, (error) =>
    onError?.({ status: 'error', message: error.message }),
  );

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      if (widgetRef.current) {
        try {
          // Close and destroy widget on unmount
          if (!widgetRef.current.isDestroyed()) {
            widgetRef.current.close();
            widgetRef.current.destroy();
          }
        } catch (error) {
          // Silently handle cleanup errors
          console.debug('[Cloudinary] Cleanup error (safe to ignore):', error);
        }
        widgetRef.current = null;
        isInitializedRef.current = false;
      }
    };
  }, []);

  // Render children with openWidget function
  return <>{children(openWidget)}</>;
};

// Default export for backward compatibility
export default CloudinaryUploadWidget;

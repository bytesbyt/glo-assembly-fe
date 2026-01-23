/**
 * Vite Configuration
 * Build tool configuration for the GLO Assembly frontend
 */

import { defineConfig, ConfigEnv, UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

// ============================================
// Helper Functions
// ============================================

/**
 * Get __dirname equivalent for ES modules
 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Resolve path relative to project root
 */
const resolvePath = (relativePath: string): string => {
  return path.resolve(__dirname, relativePath);
};

// ============================================
// Configuration
// ============================================

/**
 * Vite configuration
 * @see https://vitejs.dev/config/
 */
export default defineConfig(({ command, mode }: ConfigEnv): UserConfig => {
  const isDevelopment = mode === 'development';
  const isProduction = mode === 'production';

  return {
    // ============================================
    // Plugins
    // ============================================
    plugins: [
      react({
        // Support for React DevTools
        jsxRuntime: 'automatic',
      }),
    ],

    // ============================================
    // Path Resolution
    // ============================================
    resolve: {
      alias: {
        '@': resolvePath('./src'),
        '@/models': resolvePath('./src/models'),
        '@/types': resolvePath('./src/types'),
        '@/features': resolvePath('./src/features'),
        '@/pages': resolvePath('./src/pages'),
        '@/components': resolvePath('./src/components'),
        '@/hooks': resolvePath('./src/hooks'),
        '@/utils': resolvePath('./src/utils'),
        '@/assets': resolvePath('./src/assets'),
        '@/constants': resolvePath('./src/constants'),
        '@/layout': resolvePath('./src/layout'),
        '@/routes': resolvePath('./src/routes'),
        '@/theme': resolvePath('./src/theme'),
      },
      // File extensions to try when resolving modules
      extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    },

    // ============================================
    // Server Configuration
    // ============================================
    server: {
      port: 5173,
      strictPort: false,
      host: true,
      open: false,
      cors: true,
      // Proxy API requests in development
      proxy: {
        '/api': {
          target: process.env.VITE_API_URL || 'http://localhost:8080',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },

    // ============================================
    // Build Configuration
    // ============================================
    build: {
      // Output directory
      outDir: 'dist',
      // Assets directory (relative to outDir)
      assetsDir: 'assets',
      // Enable source maps in production for debugging
      sourcemap: isProduction ? 'hidden' : true,
      // Rollup options
      rollupOptions: {
        output: {
          // Chunk naming strategy
          chunkFileNames: (chunkInfo) => {
            const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split('/').pop() : 'chunk';
            return `js/${facadeModuleId}-[hash].js`;
          },
          // Entry file naming
          entryFileNames: 'js/[name]-[hash].js',
          // Asset file naming
          assetFileNames: (assetInfo) => {
            const extType = assetInfo.name?.split('.').pop() || 'asset';
            if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
              return `images/[name]-[hash][extname]`;
            }
            if (/css/i.test(extType)) {
              return `css/[name]-[hash][extname]`;
            }
            if (/woff|woff2|eot|ttf|otf/i.test(extType)) {
              return `fonts/[name]-[hash][extname]`;
            }
            return `[ext]/[name]-[hash][extname]`;
          },
          // Manual chunk splitting for better caching
          manualChunks: {
            // Vendor chunks
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
            'mui-vendor': ['@mui/material', '@mui/icons-material', '@mui/system'],
            'utils-vendor': ['date-fns', 'lucide-react'],
          },
        },
      },
      // Minification options
      // Using esbuild (default) - console/debugger removal handled in esbuild config below
      minify: isProduction,
      // Chunk size warnings
      chunkSizeWarningLimit: 1000, // 1MB
      // CSS code splitting
      cssCodeSplit: true,
      // Asset inlining threshold
      assetsInlineLimit: 4096, // 4KB
    },

    // ============================================
    // Preview Configuration
    // ============================================
    preview: {
      port: 4173,
      strictPort: false,
      host: true,
      open: false,
    },

    // ============================================
    // Optimization
    // ============================================
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        '@mui/material',
        '@mui/icons-material',
        '@reduxjs/toolkit',
        'react-redux',
        'date-fns',
      ],
      exclude: [],
    },

    // ============================================
    // Environment Variables
    // ============================================
    envPrefix: 'VITE_',

    // ============================================
    // CSS Configuration
    // ============================================
    css: {
      modules: {
        localsConvention: 'camelCase',
        generateScopedName: isDevelopment
          ? '[name]__[local]__[hash:base64:5]'
          : '[hash:base64:8]',
      },
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/styles/variables.scss";`,
        },
      },
      devSourcemap: isDevelopment,
    },

    // ============================================
    // ESBuild Configuration
    // ============================================
    esbuild: {
      // Remove console and debugger in production
      drop: isProduction ? ['console', 'debugger'] : [],
      // Target modern browsers
      target: 'es2020',
      // JSX configuration
      jsxFactory: 'React.createElement',
      jsxFragment: 'React.Fragment',
      // Source maps
      sourcemap: isDevelopment,
    },

    // ============================================
    // JSON Configuration
    // ============================================
    json: {
      stringify: true,
    },

    // ============================================
    // App Type
    // ============================================
    appType: 'spa',

    // ============================================
    // Logging Level
    // ============================================
    logLevel: isDevelopment ? 'info' : 'warn',

    // ============================================
    // Clear Screen
    // ============================================
    clearScreen: false,
  };
});
/// <reference types="vite/client" />

/**
 * Application Entry Point
 * Root file that bootstraps the React application
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
// @ts-ignore - store.js will be converted to TypeScript later
import store from './features/store';

// Global styles
import './index.css';

/**
 * Get root element with null checking
 */
const getRootElement = (): HTMLElement => {
  const rootElement = document.getElementById('root');

  if (!rootElement) {
    throw new Error('Root element not found. Ensure index.html has <div id="root"></div>');
  }

  return rootElement;
};

/**
 * Initialize application
 */
const initializeApp = (): void => {
  const rootElement = getRootElement();
  const root = createRoot(rootElement);

  // Wrap app with providers
  const app = (
    <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </StrictMode>
  );

  root.render(app);

  // Development logging
  if (import.meta.env.DEV) {
    console.info('🚀 Glo Assembly started in development mode');
  }
};

// Initialize error handling
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

// Bootstrap the application
initializeApp();

// Hot Module Replacement for development
if (import.meta.hot) {
  import.meta.hot.accept();
}

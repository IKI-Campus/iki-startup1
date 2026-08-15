// Ensure window.fetch is writable and safe from getter-only errors across iframe and polyfill environments
try {
  if (typeof window !== 'undefined') {
    const originalFetch = window.fetch ? window.fetch.bind(window) : undefined;
    let customFetch = originalFetch;
    Object.defineProperty(window, 'fetch', {
      get: () => customFetch,
      set: (fn) => { customFetch = fn; },
      configurable: true,
      enumerable: true
    });
  }
} catch (e) {
  // Ignore
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import './bootstrap';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import React from 'react';
import { ThemeProvider } from '@/Context/ThemeContext';

const appName = 'Smart Yacht Event Planner';

createInertiaApp({
  title: (title) => (title ? `${title} — ${appName}` : appName),
  resolve: (name) => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });
    return pages[`./Pages/${name}.jsx`];
  },
  setup({ el, App, props }) {
    createRoot(el).render(
      <React.StrictMode>
        <ThemeProvider>
          <App {...props} />
          <Toaster position="top-right" toastOptions={{ style: { borderRadius: '999px' } }} />
        </ThemeProvider>
      </React.StrictMode>
    );
  },
  progress: { color: '#3D3F94' },
});

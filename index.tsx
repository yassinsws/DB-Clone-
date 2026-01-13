
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// @ts-ignore
import { TrapAlert } from './trapalert_lib/index.js';

// Initialize TrapAlert
if (typeof window !== 'undefined') {
  new TrapAlert({
    tenantId: import.meta.env.VITE_TRAPALERT_TENANT_ID,
    collectorEndpoint: 'https://trap-alert-server.vercel.app'
  });
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

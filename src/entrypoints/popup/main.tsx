import React from 'react';
import ReactDOM from 'react-dom/client';

import '@/styles/global.css';

import { PopupApp } from '@/components/layout/popup-app';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element not found');
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <PopupApp />
  </React.StrictMode>,
);

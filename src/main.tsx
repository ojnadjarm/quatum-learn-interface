import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/globals.css';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('FAULT // #root mount point missing');
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

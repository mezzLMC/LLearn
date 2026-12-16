import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { EpitechProvider } from '../src';
import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('#root missing');
createRoot(root).render(
  <StrictMode>
    <EpitechProvider>
      <App />
    </EpitechProvider>
  </StrictMode>,
);

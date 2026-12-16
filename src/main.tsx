import { EpitechProvider } from '@epitech/ui';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/main.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EpitechProvider defaultColorScheme="dark">
      <App />
    </EpitechProvider>
  </StrictMode>,
);

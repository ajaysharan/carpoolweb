import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { HeroProvider } from './context/HeroContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HeroProvider>
      <App />
    </HeroProvider>,
  </StrictMode>
);

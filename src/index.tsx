import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/shared/styles/global.scss';
import './index.scss';
import App from './App';
import StoreProvider from '@/app/providers/StoreProvider';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <React.StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </React.StrictMode>,
);

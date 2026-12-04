import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AppProvider } from './i18n.jsx';
import { CartProvider } from './cart.jsx';
import { ServicesProvider } from './store.jsx';
import './style.css';
import './App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <ServicesProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ServicesProvider>
    </AppProvider>
  </React.StrictMode>
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/globals.css';
import { initKeycloak } from './lib/keycloak';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Authenticate via Keycloak before starting the App
initKeycloak(() => {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});

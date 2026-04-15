import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './style.css'; // Apni original style.css yahan import karein

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);